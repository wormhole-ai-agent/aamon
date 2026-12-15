import type { MetadataRoute } from "next";
import { getDb } from "@/db";
import { listPublished } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPublished(getDb());
  return [
    { url: SITE_URL, lastModified: posts[0]?.updatedAt },
    ...posts.map((post) => ({
      url: `${SITE_URL}/posts/${post.slug}`,
      lastModified: post.updatedAt,
    })),
  ];
}
