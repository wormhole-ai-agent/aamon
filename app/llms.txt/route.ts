import { getDb } from "@/db";
import { listPublished } from "@/lib/posts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await listPublished(getDb());
  const lines = posts.map((post) => {
    const link = `- [${post.title}](${SITE_URL}/posts/${post.slug})`;
    return post.excerpt ? `${link}: ${post.excerpt}` : link;
  });
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "## 文章",
    "",
    ...lines,
    "",
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
