import { and, desc, eq, inArray, notInArray, or, sql } from "drizzle-orm";
import type { Db } from "../db";
import { categories, favorites, postTranslations, posts } from "../db/schema";
import type { PostRow } from "../db/schema";
import { isForeignKeyViolation, isUniqueViolation } from "./db-errors";
import { LOCALES, SOURCE_LOCALE } from "./i18n/config";
import type { Locale } from "./i18n/config";
import type { PostInput, Translation, Translations } from "./post-input";

type PostMeta = PostRow;

type PostCategory = { slug: string; name: string };

export type LocalizedPost = PostMeta &
  Translation & {
    category: PostCategory | null;
    contentLocale: Locale;
    isFallback: boolean;
    availableLocales: Array<Locale>;
  };

export type PostSummary = Omit<LocalizedPost, "content">;

export type EditablePost = PostMeta & { translations: Translations };

type SaveResult =
  | { ok: true; post: PostMeta }
  | {
      ok: false;
      reason: "slug-taken" | "slug-locked" | "not-found" | "category-not-found";
    };

const metaColumns = {
  id: posts.id,
  slug: posts.slug,
  sourceLocale: posts.sourceLocale,
  categoryId: posts.categoryId,
  status: posts.status,
  publishedAt: posts.publishedAt,
  createdAt: posts.createdAt,
  updatedAt: posts.updatedAt,
};

const summaryColumns = {
  ...metaColumns,
  categorySlug: categories.slug,
  categoryNames: categories.names,
  localeList: sql<string>`(SELECT group_concat(${postTranslations.locale}) FROM ${postTranslations} WHERE ${postTranslations.postId} = ${posts.id})`,
  locale: postTranslations.locale,
  title: postTranslations.title,
  excerpt: postTranslations.excerpt,
};

const fullColumns = { ...summaryColumns, content: postTranslations.content };

type CategoryRef = { slug: string; names: Record<Locale, string> };

type TranslationRow<T> = PostMeta & {
  locale: Locale;
  categorySlug: string | null;
  categoryNames: CategoryRef["names"] | null;
  localeList: string;
} & T;

type RowKey =
  keyof PostMeta | "locale" | "categorySlug" | "categoryNames" | "localeList";

type Grouped<T> = {
  meta: PostMeta;
  category: CategoryRef | null;
  availableLocales: Array<Locale>;
  translations: Map<Locale, T>;
};

function groupByPost<T>(
  rows: Array<TranslationRow<T>>,
): Array<Grouped<Omit<TranslationRow<T>, RowKey>>> {
  const groups = new Map<number, Grouped<Omit<TranslationRow<T>, RowKey>>>();
  for (const row of rows) {
    const {
      id,
      slug,
      sourceLocale,
      categoryId,
      status,
      publishedAt,
      createdAt,
      updatedAt,
      locale,
      categorySlug,
      categoryNames,
      localeList,
      ...translation
    } = row;
    const group = groups.get(id) ?? {
      meta: {
        id,
        slug,
        sourceLocale,
        categoryId,
        status,
        publishedAt,
        createdAt,
        updatedAt,
      },
      category:
        categorySlug && categoryNames
          ? { slug: categorySlug, names: categoryNames }
          : null,
      availableLocales: LOCALES.filter((value) =>
        localeList.split(",").includes(value),
      ),
      translations: new Map(),
    };
    group.translations.set(locale, translation);
    groups.set(id, group);
  }
  return [...groups.values()];
}

function localize<T>(
  { meta, category, availableLocales, translations }: Grouped<T>,
  locale: Locale | null,
  categoryLocale: Locale,
):
  | (PostMeta & T & Omit<LocalizedPost, keyof PostMeta | keyof Translation>)
  | null {
  const requested = locale === null ? undefined : translations.get(locale);
  const contentLocale = requested
    ? (locale ?? meta.sourceLocale)
    : meta.sourceLocale;
  const translation = requested ?? translations.get(meta.sourceLocale);
  if (!translation) {
    return null;
  }
  return {
    ...meta,
    ...translation,
    category: category
      ? { slug: category.slug, name: category.names[categoryLocale] }
      : null,
    contentLocale,
    isFallback: locale !== null && contentLocale !== locale,
    availableLocales,
  };
}

function localizeAll<T>(
  rows: Array<TranslationRow<T>>,
  locale: Locale | null,
  categoryLocale: Locale = locale ?? SOURCE_LOCALE,
) {
  return groupByPost(rows).flatMap(
    (group) => localize(group, locale, categoryLocale) ?? [],
  );
}

async function categoryExists(db: Db, id: number | null): Promise<boolean> {
  if (id === null) {
    return true;
  }
  const row = await db
    .select({ id: categories.id })
    .from(categories)
    .where(eq(categories.id, id))
    .get();
  return row !== undefined;
}

function inLocale(locale: Locale) {
  return or(
    eq(postTranslations.locale, locale),
    eq(postTranslations.locale, posts.sourceLocale),
  );
}

type PublishedFilter = {
  categorySlug?: string;
  locale?: Locale;
  favoriteOf?: string;
};

function publishedRows(db: Db, filter: PublishedFilter = {}) {
  const { categorySlug, locale, favoriteOf } = filter;
  const visible = and(
    eq(posts.status, "published"),
    locale === undefined ? undefined : inLocale(locale),
    favoriteOf === undefined
      ? undefined
      : inArray(
          posts.id,
          db
            .select({ id: favorites.postId })
            .from(favorites)
            .where(eq(favorites.userId, favoriteOf)),
        ),
  );
  return db
    .select(summaryColumns)
    .from(posts)
    .innerJoin(postTranslations, eq(postTranslations.postId, posts.id))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .where(
      categorySlug === undefined
        ? visible
        : and(visible, eq(categories.slug, categorySlug)),
    )
    .orderBy(desc(posts.publishedAt), desc(posts.id))
    .all();
}

export async function listPublished(
  db: Db,
  locale: Locale,
  categorySlug?: string,
  favoriteOf?: string,
): Promise<Array<PostSummary>> {
  return localizeAll(
    await publishedRows(db, { categorySlug, locale, favoriteOf }),
    locale,
  );
}

export async function listPublishedByLocale(
  db: Db,
): Promise<Record<Locale, Array<PostSummary>>> {
  const rows = await publishedRows(db);
  return {
    "zh-TW": localizeAll(rows, "zh-TW"),
    zh: localizeAll(rows, "zh"),
    en: localizeAll(rows, "en"),
  };
}

export async function listAll(
  db: Db,
  categoryLocale: Locale,
): Promise<Array<PostSummary>> {
  const rows = await db
    .select(summaryColumns)
    .from(posts)
    .innerJoin(postTranslations, eq(postTranslations.postId, posts.id))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .orderBy(desc(posts.updatedAt), desc(posts.id))
    .all();
  return localizeAll(rows, null, categoryLocale);
}

function publishedSlug(slug: string, locale: Locale) {
  return and(
    eq(posts.slug, slug),
    eq(posts.status, "published"),
    inLocale(locale),
  );
}

export async function getPublishedBySlug(
  db: Db,
  slug: string,
  locale: Locale,
): Promise<LocalizedPost | null> {
  const rows = await db
    .select(fullColumns)
    .from(posts)
    .innerJoin(postTranslations, eq(postTranslations.postId, posts.id))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .where(publishedSlug(slug, locale))
    .all();
  return localizeAll(rows, locale)[0] ?? null;
}

export async function getPublishedSummaryBySlug(
  db: Db,
  slug: string,
  locale: Locale,
): Promise<PostSummary | null> {
  const rows = await db
    .select(summaryColumns)
    .from(posts)
    .innerJoin(postTranslations, eq(postTranslations.postId, posts.id))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .where(publishedSlug(slug, locale))
    .all();
  return localizeAll(rows, locale)[0] ?? null;
}

export async function getById(
  db: Db,
  id: number,
): Promise<EditablePost | null> {
  const rows = await db
    .select(fullColumns)
    .from(posts)
    .innerJoin(postTranslations, eq(postTranslations.postId, posts.id))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .where(eq(posts.id, id))
    .all();
  const [group] = groupByPost(rows);
  if (!group) {
    return null;
  }
  return {
    ...group.meta,
    translations: Object.fromEntries(group.translations),
  };
}

function translationEntries(input: PostInput) {
  return LOCALES.flatMap((locale) => {
    const translation = input.translations[locale];
    return translation ? [{ locale, ...translation }] : [];
  });
}

export async function createPost(
  db: Db,
  input: PostInput,
): Promise<SaveResult> {
  if (!(await categoryExists(db, input.categoryId))) {
    return { ok: false, reason: "category-not-found" };
  }
  const now = new Date();
  const postId = sql<number>`(SELECT ${posts.id} FROM ${posts} WHERE ${posts.slug} = ${input.slug})`;
  try {
    const [[post]] = await db.batch([
      db
        .insert(posts)
        .values({
          slug: input.slug,
          sourceLocale: input.sourceLocale,
          categoryId: input.categoryId,
          status: input.status,
          publishedAt: input.status === "published" ? now : null,
          createdAt: now,
          updatedAt: now,
        })
        .returning(metaColumns),
      ...translationEntries(input).map((entry) =>
        db
          .insert(postTranslations)
          .values({ ...entry, postId, updatedAt: now }),
      ),
    ]);
    return post ? { ok: true, post } : { ok: false, reason: "not-found" };
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { ok: false, reason: "slug-taken" };
    }
    throw error;
  }
}

export async function updatePost(
  db: Db,
  id: number,
  input: PostInput,
): Promise<SaveResult> {
  const [current, hasCategory] = await Promise.all([
    db
      .select({ slug: posts.slug, publishedAt: posts.publishedAt })
      .from(posts)
      .where(eq(posts.id, id))
      .get(),
    categoryExists(db, input.categoryId),
  ]);
  if (!current) {
    return { ok: false, reason: "not-found" };
  }
  if (current.publishedAt !== null && input.slug !== current.slug) {
    return { ok: false, reason: "slug-locked" };
  }
  if (!hasCategory) {
    return { ok: false, reason: "category-not-found" };
  }
  const now = new Date();
  const publishedAt =
    current.publishedAt ?? (input.status === "published" ? now : null);
  const entries = translationEntries(input);
  try {
    const [[post]] = await db.batch([
      db
        .update(posts)
        .set({
          slug: input.slug,
          sourceLocale: input.sourceLocale,
          categoryId: input.categoryId,
          status: input.status,
          publishedAt,
          updatedAt: now,
        })
        .where(eq(posts.id, id))
        .returning(metaColumns),
      db.delete(postTranslations).where(
        and(
          eq(postTranslations.postId, id),
          notInArray(
            postTranslations.locale,
            entries.map((entry) => entry.locale),
          ),
        ),
      ),
      ...entries.map((entry) =>
        db
          .insert(postTranslations)
          .values({ ...entry, postId: id, updatedAt: now })
          .onConflictDoUpdate({
            target: [postTranslations.postId, postTranslations.locale],
            set: {
              title: entry.title,
              excerpt: entry.excerpt,
              content: entry.content,
              updatedAt: now,
            },
          }),
      ),
    ]);
    return post ? { ok: true, post } : { ok: false, reason: "not-found" };
  } catch (error) {
    if (isUniqueViolation(error)) {
      return { ok: false, reason: "slug-taken" };
    }
    if (isForeignKeyViolation(error)) {
      return { ok: false, reason: "not-found" };
    }
    throw error;
  }
}

export async function publishDraftPost(
  db: Db,
  id: number,
): Promise<{ slug: string } | null> {
  const now = new Date();
  const [published] = await db
    .update(posts)
    .set({
      status: "published",
      publishedAt: sql`coalesce(${posts.publishedAt}, ${now.getTime()})`,
      updatedAt: now,
    })
    .where(and(eq(posts.id, id), eq(posts.status, "draft")))
    .returning({ slug: posts.slug });
  return published ?? null;
}

export async function deletePost(db: Db, id: number): Promise<void> {
  await db.delete(posts).where(eq(posts.id, id));
}
