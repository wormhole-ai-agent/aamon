import type { MetadataRoute } from "next";
import { getDb } from "@/db";
import { LOCALES, SOURCE_LOCALE } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import { postPath } from "@/lib/i18n/seo";
import { listPublished } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

function localizedUrls(path: string, locales: ReadonlyArray<Locale>) {
  return Object.fromEntries(
    locales.map((locale) => [
      locale,
      `${SITE_URL}${localizedPath(locale, path)}`,
    ]),
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPublished(getDb(), SOURCE_LOCALE);
  const home = localizedUrls("/", LOCALES);
  return [
    ...LOCALES.map((locale) => ({
      url: home[locale] ?? SITE_URL,
      lastModified: posts[0]?.updatedAt,
      alternates: { languages: home },
    })),
    ...posts.flatMap((post) => {
      const urls = localizedUrls(postPath(post.slug), post.availableLocales);
      return post.availableLocales.map((locale) => ({
        url: urls[locale] ?? SITE_URL,
        lastModified: post.updatedAt,
        alternates: { languages: urls },
      }));
    }),
  ];
}
