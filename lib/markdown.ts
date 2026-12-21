import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

type HastNode = {
  type: string;
  tagName?: string;
  properties?: { loading?: string; decoding?: string };
  children?: Array<HastNode>;
};

function rehypeLazyImages() {
  return (tree: HastNode) => {
    let seen = 0;
    const walk = (node: HastNode) => {
      if (node.type === "element" && node.tagName === "img") {
        seen += 1;
        if (seen > 1) {
          node.properties = {
            ...node.properties,
            loading: "lazy",
            decoding: "async",
          };
        }
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeLazyImages)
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
