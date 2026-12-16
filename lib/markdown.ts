import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeStringify);

const CACHE_LIMIT = 50;
const cache = new Map<string, string>();

export async function renderMarkdown(source: string): Promise<string> {
  const hit = cache.get(source);
  if (hit !== undefined) {
    cache.delete(source);
    cache.set(source, hit);
    return hit;
  }
  const html = String(await processor.process(source));
  cache.set(source, html);
  const oldest = cache.keys().next();
  if (cache.size > CACHE_LIMIT && !oldest.done) {
    cache.delete(oldest.value);
  }
  return html;
}
