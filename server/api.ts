import { createRoute, OpenAPIHono, z } from "@hono/zod-openapi";
import { getDb } from "../db";
import { addFavorite, listFavoriteIds, removeFavorite } from "../lib/favorites";

export type ApiUser = { id: string };

export type ApiDeps = {
  getUser: (request: Request) => Promise<ApiUser | null>;
  handleAuth: (request: Request) => Promise<Response>;
};

type ApiEnv = { Variables: { user: ApiUser } };

const errorSchema = z.object({ error: z.string() });
const postIdParams = z.object({ postId: z.coerce.number().int().positive() });
const unauthorized = {
  description: "Unauthorized",
  content: { "application/json": { schema: errorSchema } },
};

const listRoute = createRoute({
  method: "get",
  path: "/favorites",
  responses: {
    200: {
      description: "Favorite post ids of the current user",
      content: {
        "application/json": {
          schema: z.object({ postIds: z.array(z.number().int()) }),
        },
      },
    },
    401: unauthorized,
  },
});

const addRoute = createRoute({
  method: "put",
  path: "/favorites/{postId}",
  request: { params: postIdParams },
  responses: {
    204: { description: "Favorited" },
    401: unauthorized,
    404: {
      description: "Post not found",
      content: { "application/json": { schema: errorSchema } },
    },
  },
});

const removeRoute = createRoute({
  method: "delete",
  path: "/favorites/{postId}",
  request: { params: postIdParams },
  responses: { 204: { description: "Unfavorited" }, 401: unauthorized },
});

export function createApi({ getUser, handleAuth }: ApiDeps) {
  const app = new OpenAPIHono<ApiEnv>().basePath("/api");

  app.on(["GET", "POST"], "/auth/*", (c) => handleAuth(c.req.raw));

  app.onError((_error, c) => c.json({ error: "internal-error" }, 500));

  app.use("/favorites/*", async (c, next) => {
    c.header("Cache-Control", "private, no-store");
    c.header("Vary", "Cookie");
    const user = await getUser(c.req.raw);
    if (!user) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    c.set("user", user);
    await next();
  });
  const api = app
    .openapi(listRoute, async (c) => {
      const ids = await listFavoriteIds(getDb(), c.var.user.id);
      return c.json({ postIds: [...ids] }, 200);
    })
    .openapi(addRoute, async (c) => {
      const { postId } = c.req.valid("param");
      const found = await addFavorite(getDb(), c.var.user.id, postId);
      return found ? c.body(null, 204) : c.json({ error: "not-found" }, 404);
    })
    .openapi(removeRoute, async (c) => {
      const { postId } = c.req.valid("param");
      await removeFavorite(getDb(), c.var.user.id, postId);
      return c.body(null, 204);
    });

  api.doc31("/openapi.json", {
    openapi: "3.1.0",
    info: { title: "aamon api", version: "1.0.0" },
  });
  return api;
}

export type ApiType = ReturnType<typeof createApi>;
