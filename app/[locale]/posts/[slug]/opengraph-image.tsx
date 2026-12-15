import { getDb } from "@/db";
import { renderOgImage, ogSize } from "@/lib/og-image";
import { resolveLocaleParam } from "@/lib/i18n/request";
import { getPublishedBySlug } from "@/lib/posts";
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
  const post = await getPublishedBySlug(getDb(), slug, locale);
  return renderOgImage(post?.title ?? SITE_NAME, post?.contentLocale ?? locale);
}
