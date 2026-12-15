import { expect } from "vitest";
import {
  createPost,
  deletePost,
  getById,
  getPublishedBySlug,
  listPublished,
  updatePost,
} from "../lib/posts";
import { test } from "./fixtures";

const base = { title: "標題", excerpt: "", content: "內容" };

test("草稿不會出現在公開列表與 slug 查詢", async ({ db }) => {
  await createPost(db, { ...base, slug: "draft", status: "draft" });
  await createPost(db, { ...base, slug: "live", status: "published" });

  const list = await listPublished(db);
  expect(list.map((post) => post.slug)).toEqual(["live"]);
  expect(await getPublishedBySlug(db, "draft")).toBeNull();
  expect((await getPublishedBySlug(db, "live"))?.title).toBe("標題");
});

test("發佈時間：首次發佈設定、重新儲存保留、改回草稿清除", async ({ db }) => {
  const created = await createPost(db, { ...base, slug: "a", status: "draft" });
  expect(created).toMatchObject({ ok: true, post: { publishedAt: null } });
  if (!created.ok) {
    return;
  }
  const { id } = created.post;

  const published = await updatePost(db, id, {
    ...base,
    slug: "a",
    status: "published",
  });
  expect(published.ok && published.post.publishedAt).toBeInstanceOf(Date);

  const resaved = await updatePost(db, id, {
    ...base,
    slug: "a",
    status: "published",
  });
  expect(resaved.ok && resaved.post.publishedAt).toEqual(
    published.ok && published.post.publishedAt,
  );

  const back = await updatePost(db, id, {
    ...base,
    slug: "a",
    status: "draft",
  });
  expect(back).toMatchObject({ ok: true, post: { publishedAt: null } });
});

test("slug 重複回傳 slug-taken，自己更新自己不算重複", async ({ db }) => {
  const first = await createPost(db, {
    ...base,
    slug: "same",
    status: "draft",
  });
  expect(
    await createPost(db, { ...base, slug: "same", status: "draft" }),
  ).toEqual({
    ok: false,
    reason: "slug-taken",
  });
  if (!first.ok) {
    return;
  }
  const self = await updatePost(db, first.post.id, {
    ...base,
    slug: "same",
    status: "draft",
  });
  expect(self.ok).toBe(true);
});

test("更新不存在的文章回傳 not-found，刪除後查不到", async ({ db }) => {
  expect(
    await updatePost(db, 999, { ...base, slug: "x", status: "draft" }),
  ).toEqual({
    ok: false,
    reason: "not-found",
  });
  const created = await createPost(db, {
    ...base,
    slug: "gone",
    status: "draft",
  });
  if (!created.ok) {
    return;
  }
  await deletePost(db, created.post.id);
  expect(await getById(db, created.post.id)).toBeNull();
});

test("同時建立相同 slug：僅一筆成功，另一筆回報 slug-taken", async ({ db }) => {
  const input = { ...base, slug: "race", status: "draft" as const };
  const results = await Promise.all([
    createPost(db, input),
    createPost(db, input),
  ]);
  expect(results.filter((result) => result.ok)).toHaveLength(1);
  expect(results.filter((result) => !result.ok)).toEqual([
    { ok: false, reason: "slug-taken" },
  ]);
});

test("列表查詢不含 content", async ({ db }) => {
  await createPost(db, { ...base, slug: "s", status: "published" });
  const [item] = await listPublished(db);
  expect(item).not.toHaveProperty("content");
});
