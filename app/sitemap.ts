import type { MetadataRoute } from "next";
import { getDb } from "@/db";
import { LOCALES, SOURCE_LOCALE } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import { listPublished } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const absolute = (path: string) => `${SITE_URL}${path}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await listPublished(getDb());
  const homeLanguages = Object.fromEntries(
    LOCALES.map((locale) => [locale, absolute(localizedPath(locale))]),
  );
  return [
    ...LOCALES.map((locale) => ({
      url: absolute(localizedPath(locale)),
      lastModified: posts[0]?.updatedAt,
      alternates: { languages: homeLanguages },
    })),
    ...posts.map((post) => ({
      url: absolute(localizedPath(SOURCE_LOCALE, `/posts/${post.slug}`)),
      lastModified: post.updatedAt,
    })),
  ];
}
