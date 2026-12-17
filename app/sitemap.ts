import type { MetadataRoute } from "next";
import { getDb } from "@/db";
import { LOCALE_META, LOCALES, SOURCE_LOCALE } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import { categoryPath, postPath } from "@/lib/i18n/seo";
import { listPublishedCategories } from "@/lib/categories";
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

function latestUpdate(posts: ReadonlyArray<{ updatedAt: Date }>) {
  return posts.length > 0
    ? new Date(Math.max(...posts.map((post) => post.updatedAt.getTime())))
    : undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([
    listPublished(getDb(), SOURCE_LOCALE),
    listPublishedCategories(getDb()),
  ]);
  return [
    ...entries("/", LOCALES, SITE_URL, latestUpdate(posts)),
    ...categories.flatMap((category) =>
      entries(
        categoryPath(category.slug),
        LOCALES,
        `${SITE_URL}${localizedPath(SOURCE_LOCALE, categoryPath(category.slug))}`,
        latestUpdate(
          posts.filter((post) => post.category?.slug === category.slug),
        ),
      ),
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
