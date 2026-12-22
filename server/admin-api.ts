import { env } from "cloudflare:workers";
import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { getDb } from "../db";
import { createCategory } from "../lib/categories";
import { categoryInputSchema } from "../lib/category-input";
import { createDraft, updateDraft } from "../lib/drafts";
import {
  generateImage,
  imageRequestSchema,
  workersAiImageGenerator,
} from "../lib/image-gen";
import { imagesBindingMeasurer } from "../lib/image-size";
import { uploadImage } from "../lib/media";
import type { PostFormError } from "../lib/post-input";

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

const categoryRoute = createRoute({
  method: "post",
  path: "/categories",
  request: {
    body: {
      content: { "application/json": { schema: categoryInputSchema } },
      required: true,
    },
  },
  responses: {
    200: json("Already exists"),
    201: json("Created"),
    400: json("Invalid"),
    500: json("Failed"),
  },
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

function failureBody(
  result:
    { status: 400; form: PostFormError } | { status: number; error: string },
) {
  return "form" in result ? result.form : { error: result.error };
}

function draftSummary(result: { id: number; slug: string }) {
  return {
    id: result.id,
    slug: result.slug,
    editUrl: `/admin/posts/${result.id}`,
  };
}

function measurer() {
  return imagesBindingMeasurer(env.IMAGES);
}

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);
const ACCEPTED_BODY_TYPES = ["application/json", "multipart/form-data"];

export function createAdminApi({ isAdmin }: AdminApiDeps) {
  const app = new OpenAPIHono().basePath("/admin/api");

  app.use("*", async (c, next) => {
    if (!(await isAdmin(c.req.raw.headers))) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    await next();
  });

  app.use("*", async (c, next) => {
    if (SAFE_METHODS.has(c.req.method)) {
      await next();
      return;
    }
    const origin = c.req.header("origin");
    if (origin !== undefined && origin !== new URL(c.req.url).origin) {
      return c.json({ error: "forbidden-origin" }, 403);
    }
    const contentType = c.req.header("content-type") ?? "";
    if (!ACCEPTED_BODY_TYPES.some((type) => contentType.startsWith(type))) {
      return c.json({ error: "unsupported-content-type" }, 415);
    }
    await next();
  });

  app.onError((_error, c) => c.json({ error: "internal-error" }, 500));

  const api = app
    .openapi(createDraftRoute, async (c) => {
      const result = await createDraft(
        getDb(),
        await c.req.json().catch(() => null),
      );
      if (!result.ok) {
        return c.json(failureBody(result), result.status);
      }
      return c.json(draftSummary(result), 201);
    })
    .openapi(updateDraftRoute, async (c) => {
      const result = await updateDraft(
        getDb(),
        c.req.valid("param").id,
        await c.req.json().catch(() => null),
      );
      if (!result.ok) {
        return c.json(failureBody(result), result.status);
      }
      return c.json(draftSummary(result), 200);
    })
    .openapi(categoryRoute, async (c) => {
      const input = c.req.valid("json");
      const result = await createCategory(getDb(), input);
      return c.json({ slug: input.slug }, result.ok ? 201 : 200);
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
        const result = await uploadImage(env.MEDIA, file, measurer());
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
      const result = await uploadImage(env.MEDIA, file, measurer());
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
