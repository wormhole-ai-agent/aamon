import { env } from "cloudflare:workers";
import { expect } from "vitest";
import { createDraft, publishDraft, updateDraft } from "../lib/drafts";
import { createCategory } from "../lib/categories";
import { createPost, getById } from "../lib/posts";
import { test } from "./fixtures";

const body = {
  sourceLocale: "en",
  status: "published",
  translations: { en: { title: "Hello", excerpt: "", content: "body" } },
};

test("一律存成草稿，即使請求要求 published", async ({ db }) => {
  const result = await createDraft(db, body);
  expect(result.ok).toBe(true);
  if (!result.ok) {
    return;
  }
  expect(result.slug).toBe("hello");
  expect((await getById(db, result.id))?.status).toBe("draft");
});

test("slug 重複回 409，內容不合法回 400", async ({ db }) => {
  await createDraft(db, body);
  expect(await createDraft(db, body)).toMatchObject({ ok: false, status: 409 });
  expect(await createDraft(db, { ...body, translations: {} })).toMatchObject({
    ok: false,
    status: 400,
  });
  expect(await createDraft(db, null)).toMatchObject({ ok: false, status: 400 });
});

test("更新草稿：覆蓋翻譯、保留 slug、維持草稿", async ({ db }) => {
  const created = await createDraft(db, body);
  if (!created.ok) {
    throw new Error("create failed");
  }
  const result = await updateDraft(db, created.id, {
    status: "published",
    sourceLocale: "en",
    translations: {
      en: { title: "Renamed", excerpt: "e", content: "new" },
      "zh-TW": { title: "改名", excerpt: "", content: "新" },
    },
  });
  expect(result).toMatchObject({ ok: true, slug: "hello" });
  const post = await getById(db, created.id);
  expect(post?.status).toBe("draft");
  expect(post?.translations.en?.title).toBe("Renamed");
  expect(post?.translations["zh-TW"]?.title).toBe("改名");
});

test("更新草稿：不存在 404、已發布 409、內容不合法 400", async ({ db }) => {
  expect(await updateDraft(db, 999, body)).toMatchObject({
    ok: false,
    status: 404,
  });
  const published = await createPost(db, {
    slug: "live",
    status: "published",
    sourceLocale: "en",
    categoryId: null,
    translations: { en: { title: "Live", excerpt: "", content: "x" } },
  });
  if (!published.ok) {
    throw new Error("create failed");
  }
  expect(await updateDraft(db, published.post.id, body)).toMatchObject({
    ok: false,
    status: 409,
    error: "not-draft",
  });
  const created = await createDraft(db, body);
  if (!created.ok) {
    throw new Error("create failed");
  }
  expect(
    await updateDraft(db, created.id, {
      ...body,
      translations: { en: { title: "", excerpt: "", content: "" } },
    }),
  ).toMatchObject({ ok: false, status: 400 });
});

test("更新草稿為合併：只傳一個語系不會刪掉其他語系，傳空內容才移除", async ({
  db,
}) => {
  const created = await createDraft(db, {
    ...body,
    translations: {
      en: { title: "Hello", excerpt: "", content: "body" },
      "zh-TW": { title: "你好", excerpt: "", content: "內文" },
    },
  });
  if (!created.ok) {
    throw new Error("create failed");
  }
  await updateDraft(db, created.id, {
    translations: { en: { title: "Hello 2", excerpt: "", content: "body" } },
  });
  const merged = await getById(db, created.id);
  expect(merged?.translations.en?.title).toBe("Hello 2");
  expect(merged?.translations["zh-TW"]?.title).toBe("你好");

  await updateDraft(db, created.id, {
    translations: { "zh-TW": { title: "", excerpt: "", content: "" } },
  });
  expect(
    (await getById(db, created.id))?.translations["zh-TW"],
  ).toBeUndefined();
});

test("草稿以分類 slug 指定分類；未知 slug 回 400；更新未帶時保留", async ({
  db,
}) => {
  const category = await createCategory(db, {
    slug: "security",
    names: { "zh-TW": "資安", zh: "网络安全", en: "Security" },
    sortOrder: 0,
  });
  if (!category.ok) {
    throw new Error("category failed");
  }
  expect(await createDraft(db, { ...body, category: "nope" })).toMatchObject({
    ok: false,
    status: 400,
    form: { error: "category-invalid", field: "category" },
  });
  const created = await createDraft(db, { ...body, category: "security" });
  if (!created.ok) {
    throw new Error("create failed");
  }
  expect((await getById(db, created.id))?.categoryId).toBe(
    category.category.id,
  );

  await updateDraft(db, created.id, body);
  expect((await getById(db, created.id))?.categoryId).toBe(
    category.category.id,
  );

  await updateDraft(db, created.id, { ...body, category: null });
  expect((await getById(db, created.id))?.categoryId).toBeNull();
});

test("發佈只改狀態，不重寫翻譯，同時儲存的內容不會被蓋掉", async ({ db }) => {
  const created = await createDraft(db, body);
  if (!created.ok) {
    throw new Error("create failed");
  }
  await env.DB.exec("UPDATE post_translations SET updated_at = 1");
  expect(await publishDraft(db, created.id)).toEqual({
    ok: true,
    id: created.id,
    slug: "hello",
  });
  expect(
    await env.DB.prepare("SELECT updated_at FROM post_translations").first(
      "updated_at",
    ),
  ).toBe(1);
});

test("重新發佈曾發佈過的草稿，保留原發佈時間", async ({ db }) => {
  const created = await createDraft(db, body);
  if (!created.ok) {
    throw new Error("create failed");
  }
  await env.DB.exec("UPDATE posts SET published_at = 1000");
  await publishDraft(db, created.id);
  const post = await getById(db, created.id);
  expect(post?.status).toBe("published");
  expect(post?.publishedAt).toEqual(new Date(1000));
});
