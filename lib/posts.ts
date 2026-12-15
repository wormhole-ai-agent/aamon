import { and, desc, eq, ne } from "drizzle-orm";
import type { Db } from "../db";
import { posts } from "../db/schema";
import type { Post } from "../db/schema";
import type { PostInput } from "./post-input";

export type SaveResult =
  { ok: true; post: Post } | { ok: false; reason: "slug-taken" | "not-found" };

export type PostSummary = Omit<Post, "content">;

type SaveInput = PostInput & { slug: string };

const summaryColumns = {
  id: posts.id,
  slug: posts.slug,
  title: posts.title,
  excerpt: posts.excerpt,
  status: posts.status,
  publishedAt: posts.publishedAt,
  createdAt: posts.createdAt,
  updatedAt: posts.updatedAt,
};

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

export function listPublished(db: Db): Promise<Array<PostSummary>> {
  return db
    .select(summaryColumns)
    .from(posts)
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.publishedAt))
    .all();
}

export function listAll(db: Db): Promise<Array<PostSummary>> {
  return db
    .select(summaryColumns)
    .from(posts)
    .orderBy(desc(posts.updatedAt))
    .all();
}

export async function getPublishedBySlug(
  db: Db,
  slug: string,
): Promise<Post | null> {
  const row = await db
    .select()
    .from(posts)
    .where(and(eq(posts.slug, slug), eq(posts.status, "published")))
    .get();
  return row ?? null;
}

export async function getById(db: Db, id: number): Promise<Post | null> {
  const row = await db.select().from(posts).where(eq(posts.id, id)).get();
  return row ?? null;
}

export async function createPost(
  db: Db,
  input: SaveInput,
): Promise<SaveResult> {
  if (await isSlugTaken(db, input.slug)) {
    return { ok: false, reason: "slug-taken" };
  }
  const now = new Date();
  try {
    const post = await db
      .insert(posts)
      .values({
        ...input,
        publishedAt: input.status === "published" ? now : null,
        createdAt: now,
        updatedAt: now,
      })
      .returning()
      .get();
    return { ok: true, post };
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
  input: SaveInput,
): Promise<SaveResult> {
  const [current, slugTaken] = await Promise.all([
    getById(db, id),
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
  try {
    const post = await db
      .update(posts)
      .set({ ...input, publishedAt, updatedAt: now })
      .where(eq(posts.id, id))
      .returning()
      .get();
    return { ok: true, post };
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
