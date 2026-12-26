import { and, asc, count, eq, getTableColumns, max } from "drizzle-orm";
import type { Db } from "../db";
import { categories, posts } from "../db/schema";
import type { CategoryRow } from "../db/schema";
import type { CategoryInput } from "./category-input";
import { isUniqueViolation } from "./db-errors";
import type { Locale } from "./i18n/config";

export type Category = CategoryRow;

export type CategorySaveResult =
  | { ok: true; category: Category }
  | { ok: false; reason: "slug-taken" | "not-found" };

export function categoryName(category: Category, locale: Locale): string {
  return category.names[locale];
}

export type CategoryOption = { id: number; name: string };

export function categoryOptions(
  list: ReadonlyArray<Category>,
  locale: Locale,
): Array<CategoryOption> {
  return list.map((category) => ({
    id: category.id,
    name: categoryName(category, locale),
  }));
}

const ordering = [asc(categories.sortOrder), asc(categories.id)] as const;

export async function listCategories(
  db: Db,
): Promise<Array<Category & { postCount: number }>> {
  return db
    .select({ ...getTableColumns(categories), postCount: count(posts.id) })
    .from(categories)
    .leftJoin(posts, eq(posts.categoryId, categories.id))
    .groupBy(categories.id)
    .orderBy(...ordering)
    .all();
}

export async function listPublishedCategories(
  db: Db,
): Promise<Array<Category>> {
  return db
    .select(getTableColumns(categories))
    .from(categories)
    .innerJoin(
      posts,
      and(eq(posts.categoryId, categories.id), eq(posts.status, "published")),
    )
    .groupBy(categories.id)
    .orderBy(...ordering)
    .all();
}

export async function nextCategory(db: Db): Promise<Category | null> {
  return (
    (await db
      .select(getTableColumns(categories))
      .from(categories)
      .leftJoin(
        posts,
        and(eq(posts.categoryId, categories.id), eq(posts.status, "published")),
      )
      .groupBy(categories.id)
      .orderBy(asc(max(posts.publishedAt)), ...ordering)
      .get()) ?? null
  );
}

export async function getCategoryBySlug(
  db: Db,
  slug: string,
): Promise<Category | null> {
  return (
    (await db
      .select()
      .from(categories)
      .where(eq(categories.slug, slug))
      .get()) ?? null
  );
}

export async function getCategoryById(
  db: Db,
  id: number,
): Promise<Category | null> {
  return (
    (await db.select().from(categories).where(eq(categories.id, id)).get()) ??
    null
  );
}

export async function createCategory(
  db: Db,
  input: CategoryInput,
): Promise<CategorySaveResult> {
  try {
    const category = await db
      .insert(categories)
      .values(input)
      .returning()
      .get();
    return { ok: true, category };
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { ok: false, reason: "slug-taken" };
    }
    throw error;
  }
}

export async function updateCategory(
  db: Db,
  id: number,
  input: CategoryInput,
): Promise<CategorySaveResult> {
  try {
    const category = await db
      .update(categories)
      .set(input)
      .where(eq(categories.id, id))
      .returning()
      .get();
    return category
      ? { ok: true, category }
      : { ok: false, reason: "not-found" };
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { ok: false, reason: "slug-taken" };
    }
    throw error;
  }
}

export async function deleteCategory(db: Db, id: number): Promise<void> {
  await db.delete(categories).where(eq(categories.id, id));
}
