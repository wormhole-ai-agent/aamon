import { and, desc, eq } from "drizzle-orm";
import type { Db } from "../db";
import { favorites, posts } from "../db/schema";
import type { Locale } from "./i18n/config";
import { listPublished } from "./posts";
import type { PostSummary } from "./posts";

export async function listFavoriteIds(
  db: Db,
  userId: string,
): Promise<Set<number>> {
  const rows = await db
    .select({ postId: favorites.postId })
    .from(favorites)
    .where(eq(favorites.userId, userId))
    .all();
  return new Set(rows.map((row) => row.postId));
}

export async function listFavoritePosts(
  db: Db,
  userId: string,
  locale: Locale,
): Promise<Array<PostSummary>> {
  const [rows, published] = await Promise.all([
    db
      .select({ postId: favorites.postId })
      .from(favorites)
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt))
      .all(),
    listPublished(db, locale),
  ]);
  const order = new Map(rows.map((row, index) => [row.postId, index]));
  return published
    .filter((post) => order.has(post.id))
    .toSorted((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}

export async function addFavorite(
  db: Db,
  userId: string,
  postId: number,
): Promise<boolean> {
  const post = await db
    .select({ id: posts.id })
    .from(posts)
    .where(and(eq(posts.id, postId), eq(posts.status, "published")))
    .get();
  if (!post) {
    return false;
  }
  await db.insert(favorites).values({ userId, postId }).onConflictDoNothing();
  return true;
}

export async function removeFavorite(
  db: Db,
  userId: string,
  postId: number,
): Promise<void> {
  await db
    .delete(favorites)
    .where(and(eq(favorites.userId, userId), eq(favorites.postId, postId)));
}
