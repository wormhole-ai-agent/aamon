import { getDb } from "@/db";
import { categoryName, listPublishedCategories } from "@/lib/categories";
import {
  FALLBACK_LOCALE,
  LOCALE_META,
  LOCALES,
  SOURCE_LOCALE,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/routing";
import { ABOUT_PATH, categoryPath, postPath } from "@/lib/i18n/seo";
import { listPublishedByLocale } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

function inlineText(value: string): string {
  return value.replaceAll(/\s+/g, " ").trim();
}

function linkText(value: string): string {
  return inlineText(value).replaceAll(/[[\]()]/g, (char) => `\\${char}`);
}

export async function GET() {
  const [postsByLocale, categories] = await Promise.all([
    listPublishedByLocale(getDb()),
    listPublishedCategories(getDb()),
  ]);
  const categoryLines = categories.map((category) => {
    const url = `${SITE_URL}${localizedPath(FALLBACK_LOCALE, categoryPath(category.slug))}`;
    return `- [${linkText(categoryName(category, FALLBACK_LOCALE))}](${url})`;
  });
  const sections = LOCALES.map((locale) => {
    const lines = postsByLocale[locale]
      .filter((post) => !post.isFallback)
      .map((post) => {
        const url = `${SITE_URL}${localizedPath(locale, postPath(post.slug))}`;
        const link = `- [${linkText(post.title)}](${url})`;
        const excerpt = inlineText(post.excerpt);
        return excerpt ? `${link}: ${excerpt}` : link;
      });
    return lines.length > 0
      ? [`## ${LOCALE_META[locale].label}`, "", ...lines, ""]
      : [];
  });
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${getDictionary(SOURCE_LOCALE).site.description}`,
    "",
    "## Languages",
    "",
    ...LOCALES.map(
      (locale) =>
        `- [${LOCALE_META[locale].label}](${SITE_URL}${localizedPath(locale)}): ${getDictionary(locale).site.tagline}`,
    ),
    "",
    ...(categoryLines.length > 0
      ? ["## Categories", "", ...categoryLines, ""]
      : []),
    "## About",
    "",
    `- [${getDictionary(FALLBACK_LOCALE).about.title}](${SITE_URL}${localizedPath(FALLBACK_LOCALE, ABOUT_PATH)})`,
    "",
    ...sections.flat(),
  ].join("\n");
  return new Response(body, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=3600",
    },
  });
}
