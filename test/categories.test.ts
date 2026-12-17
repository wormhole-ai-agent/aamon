import { expect } from "vitest";
import {
  categoryName,
  createCategory,
  deleteCategory,
  getCategoryBySlug,
  listCategories,
  listPublishedCategories,
  updateCategory,
} from "../lib/categories";
import { createPost, getById } from "../lib/posts";
import { test } from "./fixtures";

const names = { "zh-TW": "資安", zh: "网络安全", en: "Security" };
const input = { slug: "security", names, sortOrder: 0 };

test("建立、查詢、更新分類，slug 重複回 slug-taken", async ({ db }) => {
  const created = await createCategory(db, input);
  if (!created.ok) {
    throw new Error("create failed");
  }
  expect(categoryName(created.category, "zh")).toBe("网络安全");
  expect(await createCategory(db, input)).toEqual({
    ok: false,
    reason: "slug-taken",
  });

  const other = await createCategory(db, { ...input, slug: "other" });
  if (!other.ok) {
    throw new Error("create failed");
  }
  expect(await updateCategory(db, other.category.id, input)).toEqual({
    ok: false,
    reason: "slug-taken",
  });
  expect(await updateCategory(db, 999, input)).toEqual({
    ok: false,
    reason: "not-found",
  });
  const renamed = await updateCategory(db, created.category.id, {
    ...input,
    names: { ...names, en: "Infosec" },
  });
  expect(renamed).toMatchObject({ ok: true });
  expect((await getCategoryBySlug(db, "security"))?.names.en).toBe("Infosec");
});

test("列表含文章數；公開列表只含有已發布文章的分類", async ({ db }) => {
  const used = await createCategory(db, input);
  await createCategory(db, { ...input, slug: "empty", sortOrder: 1 });
  if (!used.ok) {
    throw new Error("create failed");
  }
  await createPost(db, {
    slug: "draft",
    status: "draft",
    sourceLocale: "en",
    categoryId: used.category.id,
    translations: { en: { title: "T", excerpt: "", content: "" } },
  });
  expect(
    (await listCategories(db)).map((item) => [item.slug, item.postCount]),
  ).toEqual([
    ["security", 1],
    ["empty", 0],
  ]);
  expect(await listPublishedCategories(db)).toEqual([]);
  await createPost(db, {
    slug: "live",
    status: "published",
    sourceLocale: "en",
    categoryId: used.category.id,
    translations: { en: { title: "L", excerpt: "", content: "" } },
  });
  expect((await listPublishedCategories(db)).map((item) => item.slug)).toEqual([
    "security",
  ]);
});

test("刪除分類後文章變成未分類", async ({ db }) => {
  const category = await createCategory(db, input);
  if (!category.ok) {
    throw new Error("create failed");
  }
  const post = await createPost(db, {
    slug: "p",
    status: "draft",
    sourceLocale: "en",
    categoryId: category.category.id,
    translations: { en: { title: "T", excerpt: "", content: "" } },
  });
  if (!post.ok) {
    throw new Error("create failed");
  }
  await deleteCategory(db, category.category.id);
  expect((await getById(db, post.post.id))?.categoryId).toBeNull();
});
