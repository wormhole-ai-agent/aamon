import { getDb } from "@/db";
import { listPublished } from "@/lib/posts";
import { SOURCE_LOCALE } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/routing";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await listPublished(getDb());
  const lines = posts.map((post) => {
    const url = `${SITE_URL}${localizedPath(SOURCE_LOCALE, `/posts/${post.slug}`)}`;
    const link = `- [${post.title}](${url})`;
    return post.excerpt ? `${link}: ${post.excerpt}` : link;
  });
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${getDictionary(SOURCE_LOCALE).site.description}`,
    "",
    "## Posts",
    "",
    ...lines,
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
