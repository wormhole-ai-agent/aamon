import type { MetadataRoute } from "next";
import { getDb } from "@/db";
import { LOCALE_META, LOCALES, SOURCE_LOCALE } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import { postPath } from "@/lib/i18n/seo";
import { listPublished } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

function localizedUrls(path: string, locales: ReadonlyArray<Locale>) {
  return locales.map((locale) => ({
    locale,
    url: `${SITE_URL}${localizedPath(locale, path)}`,
  }));
}

function entries(
  path: string,
  locales: ReadonlyArray<Locale>,
  defaultUrl: string,
  updatedAt?: Date,
) {
  const urls = localizedUrls(path, locales);
  const languages = {
    ...Object.fromEntries(
      urls.map(({ locale, url }) => [LOCALE_META[locale].htmlLang, url]),
    ),
    "x-default": defaultUrl,
  };
  return urls.map(({ url }) => ({
    url,
    lastModified: updatedAt,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPublished(getDb(), SOURCE_LOCALE);
  return [
    ...entries(
      "/",
      LOCALES,
      SITE_URL,
      posts.length > 0
        ? new Date(Math.max(...posts.map((post) => post.updatedAt.getTime())))
        : undefined,
    ),
    ...posts.flatMap((post) =>
      entries(
        postPath(post.slug),
        post.availableLocales,
        `${SITE_URL}${localizedPath(post.sourceLocale, postPath(post.slug))}`,
        post.updatedAt,
      ),
    ),
  ];
}
