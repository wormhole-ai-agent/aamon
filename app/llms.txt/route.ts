import { getDb } from "@/db";
import { LOCALE_META, LOCALES, SOURCE_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/routing";
import { postPath } from "@/lib/i18n/seo";
import { listPublished } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const sections = await Promise.all(
    LOCALES.map(async (locale) => {
      const posts = await listPublished(db, locale);
      const lines = posts
        .filter((post) => !post.isFallback)
        .map((post) => {
          const url = `${SITE_URL}${localizedPath(locale, postPath(post.slug))}`;
          const link = `- [${post.title}](${url})`;
          return post.excerpt ? `${link}: ${post.excerpt}` : link;
        });
      return lines.length > 0
        ? [`## ${LOCALE_META[locale].label}`, "", ...lines, ""]
        : [];
    }),
  );
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${getDictionary(SOURCE_LOCALE).site.description}`,
    "",
    ...sections.flat(),
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
