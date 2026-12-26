import { expect, vi } from "vitest";
import {
  categoryName,
  createCategory,
  deleteCategory,
  getCategoryBySlug,
  listCategories,
  listPublishedCategories,
  nextCategory,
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

test("輪替取最久沒發佈的分類，草稿不算，沒發過的優先", async ({ db }) => {
  expect(await nextCategory(db)).toBeNull();
  const ids: Array<number> = [];
  for (const [sortOrder, slug] of ["a", "b", "c"].entries()) {
    const created = await createCategory(db, { ...input, slug, sortOrder });
    if (!created.ok) {
      throw new Error("create failed");
    }
    ids.push(created.category.id);
  }
  const order: Array<string | undefined> = [];
  for (let turn = 0; turn < 6; turn += 1) {
    vi.setSystemTime(new Date(2026, 0, turn + 1));
    const next = await nextCategory(db);
    order.push(next?.slug);
    for (const status of ["published", "draft"] as const) {
      await createPost(db, {
        slug: `${status}-${turn}`,
        status,
        sourceLocale: "en",
        categoryId:
          status === "published" ? (next?.id ?? null) : (ids[1] ?? null),
        translations: { en: { title: "T", excerpt: "", content: "" } },
      });
    }
  }
  vi.useRealTimers();
  expect(order).toEqual(["a", "b", "c", "a", "b", "c"]);
});
