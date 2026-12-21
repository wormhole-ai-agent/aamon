import { env } from "cloudflare:workers";
import { expect } from "vitest";
import type { PostInput } from "../lib/post-input";
import {
  createPost,
  deletePost,
  getById,
  getPublishedBySlug,
  getPublishedSummaryBySlug,
  listAll,
  listPublished,
  listPublishedByLocale,
  updatePost,
} from "../lib/posts";
import { createCategory } from "../lib/categories";
import { test } from "./fixtures";

const zhTW = { title: "標題", excerpt: "摘要", content: "內容" };
const en = { title: "Title", excerpt: "Excerpt", content: "Body" };

function input(overrides: Partial<PostInput> = {}): PostInput {
  return {
    slug: "post",
    status: "draft",
    sourceLocale: "zh-TW",
    categoryId: null,
    translations: { "zh-TW": zhTW },
    ...overrides,
  };
}

test("草稿不會出現在公開列表與 slug 查詢", async ({ db }) => {
  await createPost(db, input({ slug: "draft" }));
  await createPost(db, input({ slug: "live", status: "published" }));

  const list = await listPublished(db, "zh-TW");
  expect(list.map((post) => post.slug)).toEqual(["live"]);
  expect(await getPublishedBySlug(db, "draft", "zh-TW")).toBeNull();
  expect((await getPublishedBySlug(db, "live", "zh-TW"))?.title).toBe("標題");
});

test("有翻譯時顯示該語言，否則 fallback 原文並標記", async ({ db }) => {
  await createPost(
    db,
    input({
      slug: "multi",
      status: "published",
      translations: { "zh-TW": zhTW, en },
    }),
  );

  expect(await getPublishedBySlug(db, "multi", "en")).toMatchObject({
    ...en,
    contentLocale: "en",
    isFallback: false,
    availableLocales: ["zh-TW", "en"],
  });
  expect(await getPublishedBySlug(db, "multi", "zh")).toMatchObject({
    ...zhTW,
    contentLocale: "zh-TW",
    isFallback: true,
  });
  const [item] = await listPublished(db, "en");
  expect(item).toMatchObject({ title: "Title", contentLocale: "en" });
  expect(item).not.toHaveProperty("content");
});

test("後台列表以原文顯示並列出已翻譯語言", async ({ db }) => {
  await createPost(
    db,
    input({ sourceLocale: "en", translations: { en, zh: zhTW } }),
  );
  const [item] = await listAll(db, "zh-TW");
  expect(item).toMatchObject({
    title: "Title",
    contentLocale: "en",
    availableLocales: ["zh", "en"],
  });
});

test("更新會新增、修改並移除翻譯，舊欄位同步原文", async ({ db }) => {
  const created = await createPost(db, input());
  if (!created.ok) {
    throw new Error("create failed");
  }
  const { id } = created.post;

  await updatePost(
    db,
    id,
    input({ translations: { "zh-TW": { ...zhTW, title: "新標題" }, en } }),
  );
  expect((await getById(db, id))?.translations).toEqual({
    "zh-TW": { ...zhTW, title: "新標題" },
    en,
  });

  await updatePost(db, id, input({ sourceLocale: "en", translations: { en } }));
  const updated = await getById(db, id);
  expect(updated?.translations).toEqual({ en });
  expect(updated?.sourceLocale).toBe("en");
});

test("發佈時間：首次發佈設定、重新儲存與改回草稿都保留", async ({ db }) => {
  const created = await createPost(db, input({ slug: "a" }));
  expect(created).toMatchObject({ ok: true, post: { publishedAt: null } });
  if (!created.ok) {
    return;
  }
  const { id } = created.post;

  const published = await updatePost(
    db,
    id,
    input({ slug: "a", status: "published" }),
  );
  expect(published.ok && published.post.publishedAt).toBeInstanceOf(Date);

  const resaved = await updatePost(
    db,
    id,
    input({ slug: "a", status: "published" }),
  );
  expect(resaved.ok && resaved.post.publishedAt).toEqual(
    published.ok && published.post.publishedAt,
  );

  const back = await updatePost(db, id, input({ slug: "a" }));
  expect(back.ok && back.post.publishedAt).toEqual(
    published.ok && published.post.publishedAt,
  );
  expect(back).toMatchObject({ ok: true, post: { status: "draft" } });
});

test("曾發佈的文章不可修改 slug，草稿可以", async ({ db }) => {
  const draft = await createPost(db, input({ slug: "d" }));
  if (!draft.ok) {
    throw new Error("create failed");
  }
  expect(
    await updatePost(db, draft.post.id, input({ slug: "d2" })),
  ).toMatchObject({ ok: true, post: { slug: "d2" } });

  await updatePost(
    db,
    draft.post.id,
    input({ slug: "d2", status: "published" }),
  );
  expect(await updatePost(db, draft.post.id, input({ slug: "d3" }))).toEqual({
    ok: false,
    reason: "slug-locked",
  });
});

test("slug 重複回傳 slug-taken，自己更新自己不算重複", async ({ db }) => {
  const first = await createPost(db, input({ slug: "same" }));
  expect(await createPost(db, input({ slug: "same" }))).toEqual({
    ok: false,
    reason: "slug-taken",
  });
  if (!first.ok) {
    return;
  }
  const self = await updatePost(db, first.post.id, input({ slug: "same" }));
  expect(self.ok).toBe(true);
});

test("更新不存在的文章回傳 not-found，刪除後翻譯一併移除", async ({ db }) => {
  expect(await updatePost(db, 999, input({ slug: "x" }))).toEqual({
    ok: false,
    reason: "not-found",
  });
  const created = await createPost(
    db,
    input({ slug: "gone", translations: { "zh-TW": zhTW, en } }),
  );
  if (!created.ok) {
    return;
  }
  await deletePost(db, created.post.id);
  expect(await getById(db, created.post.id)).toBeNull();
  const remaining = await env.DB.prepare(
    "SELECT COUNT(*) AS count FROM post_translations",
  ).first<{ count: number }>();
  expect(remaining?.count).toBe(0);
});

test("同時建立相同 slug：僅一筆成功，另一筆回報 slug-taken", async ({ db }) => {
  const results = await Promise.all([
    createPost(db, input({ slug: "race" })),
    createPost(db, input({ slug: "race" })),
  ]);
  expect(results.filter((result) => result.ok)).toHaveLength(1);
  expect(results.filter((result) => !result.ok)).toEqual([
    { ok: false, reason: "slug-taken" },
  ]);
  const count = await env.DB.prepare(
    "SELECT COUNT(*) AS count FROM post_translations",
  ).first<{ count: number }>();
  expect(count?.count).toBe(1);
});

test("一次查詢取得各語言列表，與單語查詢一致；摘要查詢不含內文", async ({
  db,
}) => {
  await createPost(
    db,
    input({
      slug: "multi",
      status: "published",
      translations: { "zh-TW": zhTW, en },
    }),
  );

  const byLocale = await listPublishedByLocale(db);
  expect(byLocale.en).toEqual(await listPublished(db, "en"));
  expect(byLocale.zh[0]?.isFallback).toBe(true);

  const summary = await getPublishedSummaryBySlug(db, "multi", "en");
  expect(summary?.title).toBe("Title");
  expect(summary).not.toHaveProperty("content");
});

const names = { "zh-TW": "資安", zh: "网络安全", en: "Security" };

async function makeCategory(
  db: Parameters<typeof createCategory>[0],
  slug = "security",
) {
  const result = await createCategory(db, { slug, names, sortOrder: 0 });
  if (!result.ok) {
    throw new Error("category failed");
  }
  return result.category;
}

test("文章帶分類：依語言顯示名稱，並可依分類篩選", async ({ db }) => {
  const category = await makeCategory(db);
  await createPost(
    db,
    input({ slug: "a", status: "published", categoryId: category.id }),
  );
  await createPost(db, input({ slug: "b", status: "published" }));

  const all = await listPublished(db, "en");
  expect(all.map((post) => [post.slug, post.category?.name])).toEqual(
    expect.arrayContaining([
      ["a", "Security"],
      ["b", undefined],
    ]),
  );
  const filtered = await listPublished(db, "zh", "security");
  expect(filtered.map((post) => post.slug)).toEqual(["a"]);
  expect(filtered[0]?.category).toEqual({ slug: "security", name: "网络安全" });
  expect(await listPublished(db, "zh", "missing")).toEqual([]);
});

test("分類不存在時建立與更新都回 category-not-found", async ({ db }) => {
  expect(await createPost(db, input({ categoryId: 999 }))).toEqual({
    ok: false,
    reason: "category-not-found",
  });
  const created = await createPost(db, input());
  if (!created.ok) {
    throw new Error("create failed");
  }
  expect(
    await updatePost(db, created.post.id, input({ categoryId: 999 })),
  ).toEqual({ ok: false, reason: "category-not-found" });
});
