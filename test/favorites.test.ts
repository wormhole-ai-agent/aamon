import { env } from "cloudflare:workers";
import { expect } from "vitest";
import {
  addFavorite,
  listFavoriteIds,
  listFavoritePosts,
  removeFavorite,
} from "../lib/favorites";
import { createPost } from "../lib/posts";
import type { PostInput } from "../lib/post-input";
import { test } from "./fixtures";

async function seedUser(id: string) {
  await env.DB.prepare("INSERT INTO user (id, name, email) VALUES (?, ?, ?)")
    .bind(id, id, `${id}@example.com`)
    .run();
}

async function seedPost(
  db: Parameters<typeof createPost>[0],
  slug: string,
  status: PostInput["status"],
) {
  const created = await createPost(db, {
    slug,
    status,
    sourceLocale: "en",
    categoryId: null,
    translations: { en: { title: slug, excerpt: "", content: "" } },
  });
  if (!created.ok) {
    throw new Error("create failed");
  }
  return created.post.id;
}

test("收藏可重複加入、移除，且只收已發佈文章", async ({ db }) => {
  await seedUser("u1");
  const live = await seedPost(db, "live", "published");
  const draft = await seedPost(db, "draft", "draft");

  expect(await addFavorite(db, "u1", live)).toBe(true);
  expect(await addFavorite(db, "u1", live)).toBe(true);
  expect(await addFavorite(db, "u1", draft)).toBe(false);
  expect(await addFavorite(db, "u1", 9999)).toBe(false);
  expect([...(await listFavoriteIds(db, "u1"))]).toEqual([live]);

  await removeFavorite(db, "u1", live);
  await removeFavorite(db, "u1", live);
  expect([...(await listFavoriteIds(db, "u1"))]).toEqual([]);
});

test("收藏清單依收藏時間新到舊，且各使用者互不影響", async ({ db }) => {
  await seedUser("u1");
  await seedUser("u2");
  const a = await seedPost(db, "a", "published");
  const b = await seedPost(db, "b", "published");
  await addFavorite(db, "u1", a);
  await env.DB.exec("UPDATE favorites SET created_at = created_at - 1000");
  await addFavorite(db, "u1", b);
  await addFavorite(db, "u2", a);

  expect(
    (await listFavoritePosts(db, "u1", "en")).map((post) => post.slug),
  ).toEqual(["b", "a"]);
  expect(
    (await listFavoritePosts(db, "u2", "en")).map((post) => post.slug),
  ).toEqual(["a"]);
});
