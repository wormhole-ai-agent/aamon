import { getDb } from "@/db";
import { LOCALE_META, LOCALES, SOURCE_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/routing";
import { postPath } from "@/lib/i18n/seo";
import { listPublishedByLocale } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const postsByLocale = await listPublishedByLocale(getDb());
  const sections = LOCALES.map((locale) => {
    const lines = postsByLocale[locale]
      .filter((post) => !post.isFallback)
      .map((post) => {
        const url = `${SITE_URL}${localizedPath(locale, postPath(post.slug))}`;
        const link = `- [${post.title}](${url})`;
        return post.excerpt ? `${link}: ${post.excerpt}` : link;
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
    ...sections.flat(),
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
