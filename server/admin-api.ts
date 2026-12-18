import { env } from "cloudflare:workers";
import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { getDb } from "../db";
import { createDraft, updateDraft } from "../lib/drafts";
import {
  generateImage,
  imageRequestSchema,
  workersAiImageGenerator,
} from "../lib/image-gen";
import { uploadImage } from "../lib/media";

export type AdminApiDeps = {
  isAdmin: (headers: Headers) => Promise<boolean>;
};

const looseObject = z.record(z.string(), z.unknown());
const json = (description: string) => ({
  description,
  content: { "application/json": { schema: looseObject } },
});
const draftBody = {
  content: { "application/json": { schema: looseObject } },
  required: false,
};
const draftResponses = {
  400: json("Invalid input"),
  404: json("Not found"),
  409: json("Conflict"),
  500: json("Failed"),
};

const createDraftRoute = createRoute({
  method: "post",
  path: "/drafts",
  request: { body: draftBody },
  responses: { 201: json("Created"), ...draftResponses },
});

const updateDraftRoute = createRoute({
  method: "put",
  path: "/drafts/{id}",
  request: {
    params: z.object({ id: z.coerce.number().int().positive() }),
    body: draftBody,
  },
  responses: { 200: json("Updated"), ...draftResponses },
});

const imageRoute = createRoute({
  method: "post",
  path: "/images",
  request: {
    body: {
      content: { "application/json": { schema: imageRequestSchema } },
      required: true,
    },
  },
  responses: {
    200: json("Generated"),
    400: json("Invalid"),
    500: json("Failed"),
  },
});

const uploadRoute = createRoute({
  method: "post",
  path: "/upload",
  request: {
    body: {
      content: {
        "multipart/form-data": {
          schema: z.object({
            file: z
              .instanceof(File)
              .openapi({ type: "string", format: "binary" }),
          }),
        },
      },
      required: true,
    },
  },
  responses: { 200: json("Uploaded"), 400: json("Invalid") },
});

export function createAdminApi({ isAdmin }: AdminApiDeps) {
  const app = new OpenAPIHono().basePath("/admin/api");

  app.use("*", async (c, next) => {
    if (!(await isAdmin(c.req.raw.headers))) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    await next();
  });

  const api = app
    .openapi(createDraftRoute, async (c) => {
      const result = await createDraft(
        getDb(),
        await c.req.json().catch(() => null),
      );
      if (!result.ok) {
        return c.json(
          result.status === 400 ? result.form : { error: result.error },
          result.status,
        );
      }
      return c.json(
        {
          id: result.id,
          slug: result.slug,
          editUrl: `/admin/posts/${result.id}`,
        },
        201,
      );
    })
    .openapi(updateDraftRoute, async (c) => {
      const result = await updateDraft(
        getDb(),
        c.req.valid("param").id,
        await c.req.json().catch(() => null),
      );
      if (!result.ok) {
        return c.json(
          result.status === 400 ? result.form : { error: result.error },
          result.status,
        );
      }
      return c.json(
        {
          id: result.id,
          slug: result.slug,
          editUrl: `/admin/posts/${result.id}`,
        },
        200,
      );
    })
    .openapi(imageRoute, async (c) => {
      const { prompt, kind } = c.req.valid("json");
      const ai = "AI" in env ? env.AI : undefined;
      if (!ai) {
        return c.json({ error: "image-failed" }, 500);
      }
      try {
        const file = await generateImage(
          workersAiImageGenerator(ai),
          prompt,
          kind,
        );
        const result = await uploadImage(env.MEDIA, file);
        if (!result.ok) {
          return c.json({ error: result.error }, 400);
        }
        return c.json({ url: `${env.MEDIA_BASE_URL}/${result.key}` }, 200);
      } catch {
        return c.json({ error: "image-failed" }, 500);
      }
    })
    .openapi(uploadRoute, async (c) => {
      const { file } = c.req.valid("form");
      const result = await uploadImage(env.MEDIA, file);
      if (!result.ok) {
        return c.json({ error: result.error }, 400);
      }
      return c.json({ url: `${env.MEDIA_BASE_URL}/${result.key}` }, 200);
    });

  api.doc31("/openapi.json", {
    openapi: "3.1.0",
    info: { title: "aamon admin api", version: "1.0.0" },
  });
  return api;
}
