import { getDb } from "@/db";
import { cachedOgImage, renderOgImage, ogSize } from "@/lib/og-image";
import { resolveLocaleParam } from "@/lib/i18n/request";
import { getPublishedSummaryBySlug } from "@/lib/posts";
import { SITE_NAME } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_NAME;

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const [locale, { slug }] = await Promise.all([
    resolveLocaleParam(params),
    params,
  ]);
  const post = await getPublishedSummaryBySlug(getDb(), slug, locale);
  if (!post) {
    return new Response(null, { status: 404 });
  }
  return cachedOgImage(
    `post/${locale}/${slug}/${post.updatedAt.getTime()}`,
    () => renderOgImage(post.title, post.contentLocale),
  );
}
