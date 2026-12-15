import { and, desc, eq, ne, notInArray, sql } from "drizzle-orm";
import type { Db } from "../db";
import { postTranslations, posts } from "../db/schema";
import type { PostRow } from "../db/schema";
import { LOCALES } from "./i18n/config";
import type { Locale } from "./i18n/config";
import type { PostInput, Translation, Translations } from "./post-input";

export type PostMeta = Omit<
  PostRow,
  "legacyTitle" | "legacyExcerpt" | "legacyContent"
>;

export type LocalizedPost = PostMeta &
  Translation & {
    contentLocale: Locale;
    isFallback: boolean;
    availableLocales: Array<Locale>;
  };

export type PostSummary = Omit<LocalizedPost, "content">;

export type EditablePost = PostMeta & { translations: Translations };

export type SaveResult =
  | { ok: true; post: PostMeta }
  | { ok: false; reason: "slug-taken" | "not-found" };

const metaColumns = {
  id: posts.id,
  slug: posts.slug,
  sourceLocale: posts.sourceLocale,
  status: posts.status,
  publishedAt: posts.publishedAt,
  createdAt: posts.createdAt,
  updatedAt: posts.updatedAt,
};

const summaryColumns = {
  ...metaColumns,
  locale: postTranslations.locale,
  title: postTranslations.title,
  excerpt: postTranslations.excerpt,
};

const fullColumns = { ...summaryColumns, content: postTranslations.content };

type TranslationRow<T> = PostMeta & { locale: Locale } & T;

type Grouped<T> = { meta: PostMeta; translations: Map<Locale, T> };

function groupByPost<T>(
  rows: Array<TranslationRow<T>>,
): Array<Grouped<Omit<TranslationRow<T>, keyof PostMeta | "locale">>> {
  const groups = new Map<
    number,
    Grouped<Omit<TranslationRow<T>, keyof PostMeta | "locale">>
  >();
  for (const row of rows) {
    const {
      id,
      slug,
      sourceLocale,
      status,
      publishedAt,
      createdAt,
      updatedAt,
      locale,
      ...translation
    } = row;
    const group = groups.get(id) ?? {
      meta: {
        id,
        slug,
        sourceLocale,
        status,
        publishedAt,
        createdAt,
        updatedAt,
      },
      translations: new Map(),
    };
    group.translations.set(locale, translation);
    groups.set(id, group);
  }
  return [...groups.values()];
}

function localize<T>(
  { meta, translations }: Grouped<T>,
  locale: Locale | null,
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
    contentLocale,
    isFallback: locale !== null && contentLocale !== locale,
    availableLocales: LOCALES.filter((value) => translations.has(value)),
  };
}

function localizeAll<T>(rows: Array<TranslationRow<T>>, locale: Locale | null) {
  return groupByPost(rows).flatMap((group) => localize(group, locale) ?? []);
}

function isUniqueViolation(error: unknown): boolean {
  const cause = error instanceof Error ? error.cause : undefined;
  return [error, cause].some((value) =>
    String(value).includes("UNIQUE constraint"),
  );
}

async function isSlugTaken(
  db: Db,
  slug: string,
  exceptId?: number,
): Promise<boolean> {
  const sameSlug = eq(posts.slug, slug);
  const taken = await db
    .select({ id: posts.id })
    .from(posts)
    .where(
      exceptId === undefined ? sameSlug : and(sameSlug, ne(posts.id, exceptId)),
    )
    .get();
  return taken !== undefined;
}

function publishedRows(db: Db) {
  return db
    .select(summaryColumns)
    .from(posts)
    .innerJoin(postTranslations, eq(postTranslations.postId, posts.id))
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.publishedAt), desc(posts.id))
    .all();
}

export async function listPublished(
  db: Db,
  locale: Locale,
): Promise<Array<PostSummary>> {
  return localizeAll(await publishedRows(db), locale);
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

export async function listAll(db: Db): Promise<Array<PostSummary>> {
  const rows = await db
    .select(summaryColumns)
    .from(posts)
    .innerJoin(postTranslations, eq(postTranslations.postId, posts.id))
    .orderBy(desc(posts.updatedAt), desc(posts.id))
    .all();
  return localizeAll(rows, null);
}

function publishedSlug(slug: string) {
  return and(eq(posts.slug, slug), eq(posts.status, "published"));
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
    .where(publishedSlug(slug))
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
    .where(publishedSlug(slug))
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

function legacyColumns(input: PostInput) {
  const source = input.translations[input.sourceLocale];
  return {
    legacyTitle: source?.title ?? "",
    legacyExcerpt: source?.excerpt ?? "",
    legacyContent: source?.content ?? "",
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
  if (await isSlugTaken(db, input.slug)) {
    return { ok: false, reason: "slug-taken" };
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
          status: input.status,
          ...legacyColumns(input),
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
  const [current, slugTaken] = await Promise.all([
    db
      .select({ publishedAt: posts.publishedAt })
      .from(posts)
      .where(eq(posts.id, id))
      .get(),
    isSlugTaken(db, input.slug, id),
  ]);
  if (!current) {
    return { ok: false, reason: "not-found" };
  }
  if (slugTaken) {
    return { ok: false, reason: "slug-taken" };
  }
  const now = new Date();
  const publishedAt =
    input.status === "published" ? (current.publishedAt ?? now) : null;
  const entries = translationEntries(input);
  try {
    const [[post]] = await db.batch([
      db
        .update(posts)
        .set({
          slug: input.slug,
          sourceLocale: input.sourceLocale,
          status: input.status,
          ...legacyColumns(input),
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
    throw error;
  }
}

export async function deletePost(db: Db, id: number): Promise<void> {
  await db.delete(posts).where(eq(posts.id, id));
}
