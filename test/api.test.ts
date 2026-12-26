import { env } from "cloudflare:workers";
import { expect, vi } from "vitest";
import { getCategoryBySlug } from "../lib/categories";
import { createPost, getById } from "../lib/posts";
import { createAdminApi } from "../server/admin-api";
import { createApi } from "../server/api";
import { test } from "./fixtures";

const reader = (user: { id: string } | null) =>
  createApi({
    getUser: () => Promise.resolve(user),
    handleAuth: () => Promise.resolve(new Response("auth")),
  });

const adminApi = (isAdmin: boolean, onPublished = () => {}) =>
  createAdminApi({ isAdmin: () => Promise.resolve(isAdmin), onPublished });

async function seed(db: Parameters<typeof createPost>[0]) {
  await env.DB.prepare("INSERT INTO user (id, name, email) VALUES (?, ?, ?)")
    .bind("u1", "u1", "u1@example.com")
    .run();
  const created = await createPost(db, {
    slug: "live",
    status: "published",
    sourceLocale: "en",
    categoryId: null,
    translations: { en: { title: "L", excerpt: "", content: "" } },
  });
  if (!created.ok) {
    throw new Error("create failed");
  }
  return created.post.id;
}

test("未登入存取收藏回 401", async () => {
  const app = reader(null);
  expect((await app.request("/api/favorites")).status).toBe(401);
  expect(
    (await app.request("/api/favorites/1", { method: "PUT" })).status,
  ).toBe(401);
});

test("收藏 PUT / DELETE 回 204，參數錯誤回 400，文章不存在回 404", async ({
  db,
}) => {
  const id = await seed(db);
  const app = reader({ id: "u1" });

  expect(
    (await app.request("/api/favorites/abc", { method: "PUT" })).status,
  ).toBe(400);
  expect(
    (await app.request("/api/favorites/999", { method: "PUT" })).status,
  ).toBe(404);
  expect(
    (await app.request(`/api/favorites/${id}`, { method: "PUT" })).status,
  ).toBe(204);
  expect(await (await app.request("/api/favorites")).json()).toEqual({
    postIds: [id],
  });
  expect(
    (await app.request(`/api/favorites/${id}`, { method: "DELETE" })).status,
  ).toBe(204);
  expect(await (await app.request("/api/favorites")).json()).toEqual({
    postIds: [],
  });
});

test("OpenAPI 文件可取得", async () => {
  const response = await reader(null).request("/api/openapi.json");
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({ openapi: "3.1.0" });
});

test("admin API 未授權回 401，授權後可建立草稿", async ({ db }) => {
  const denied = adminApi(false);
  expect(
    (await denied.request("/admin/api/drafts", { method: "POST" })).status,
  ).toBe(401);

  const allowed = adminApi(true);
  const response = await allowed.request("/admin/api/drafts", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      slug: "from-api",
      sourceLocale: "en",
      translations: { en: { title: "T", excerpt: "", content: "" } },
    }),
  });
  expect(response.status).toBe(201);
  const body: { id: number; slug: string } = await response.json();
  expect(body.slug).toBe("from-api");
  expect((await getById(db, body.id))?.status).toBe("draft");
});

test("admin API 寫入：跨站 Origin 回 403，非 JSON 內容回 415，無 Origin 的 JSON 通過", async () => {
  const app = adminApi(true);
  const body = JSON.stringify({
    slug: "guarded",
    sourceLocale: "en",
    translations: { en: { title: "T", excerpt: "", content: "" } },
  });
  const crossSite = await app.request("http://localhost/admin/api/drafts", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://evil.example",
    },
    body,
  });
  expect(crossSite.status).toBe(403);

  const plain = await app.request("http://localhost/admin/api/drafts", {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body,
  });
  expect(plain.status).toBe(415);

  const sameOrigin = await app.request("http://localhost/admin/api/drafts", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://localhost" },
    body,
  });
  expect(sameOrigin.status).toBe(201);
});

test("收藏回應標記為 private, no-store", async () => {
  const response = await reader({ id: "u1" }).request("/api/favorites");
  expect(response.headers.get("cache-control")).toBe("private, no-store");
  expect(response.headers.get("vary")).toBe("Cookie");
});

test("admin API 建立分類，已存在時沿用不覆寫", async ({ db }) => {
  const app = adminApi(true);
  const post = (name: string) =>
    app.request("/admin/api/categories", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        slug: "dev-tools",
        names: { en: name, zh: name, "zh-TW": name },
        sortOrder: 0,
      }),
    });

  expect((await post("Dev Tools")).status).toBe(201);
  expect((await post("Other")).status).toBe(200);
  expect((await getCategoryBySlug(db, "dev-tools"))?.names.en).toBe(
    "Dev Tools",
  );
});

test("admin API 發佈草稿並觸發重新驗證，重複呼叫維持已發佈", async ({ db }) => {
  const draft = await createPost(db, {
    slug: "ready",
    status: "draft",
    sourceLocale: "en",
    categoryId: null,
    translations: { en: { title: "R", excerpt: "", content: "body" } },
  });
  if (!draft.ok) {
    throw new Error("create failed");
  }
  const onPublished = vi.fn<() => void>();
  const app = adminApi(true, onPublished);
  const publish = (id: number) =>
    app.request(`/admin/api/drafts/${id}/publish`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{}",
    });

  expect((await publish(draft.post.id)).status).toBe(200);
  expect(onPublished).toHaveBeenCalledTimes(1);
  const post = await getById(db, draft.post.id);
  expect(post?.status).toBe("published");
  expect(post?.publishedAt).toBeInstanceOf(Date);
  expect(post?.translations.en?.content).toBe("body");
  expect((await publish(draft.post.id)).status).toBe(200);
  expect((await publish(999)).status).toBe(404);
});
