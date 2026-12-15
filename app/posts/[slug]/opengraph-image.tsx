import { getDb } from "@/db";
import { renderOgImage, ogSize } from "@/lib/og-image";
import { getPublishedBySlug } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_NAME;

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedBySlug(getDb(), slug);
  return renderOgImage(post?.title ?? SITE_NAME);
}
