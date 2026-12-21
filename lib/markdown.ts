import type { Element, Root, RootContent } from "hast";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

function isImage(node: RootContent): boolean {
  return node.type === "element" && node.tagName === "img";
}

function isBlank(node: RootContent): boolean {
  return node.type === "text" && node.value.trim() === "";
}

function pruneImages(parent: Root | Element, prefix: string): void {
  for (let index = parent.children.length - 1; index >= 0; index -= 1) {
    const node = parent.children[index];
    if (node?.type !== "element") {
      continue;
    }
    if (node.tagName === "img") {
      const { src } = node.properties;
      if (typeof src !== "string" || !src.startsWith(prefix)) {
        parent.children.splice(index, 1);
      }
      continue;
    }
    const hadImage = node.children.some(isImage);
    pruneImages(node, prefix);
    if (hadImage && node.tagName === "p" && node.children.every(isBlank)) {
      parent.children.splice(index, 1);
    }
  }
}

function findFirstImage(children: Array<RootContent>): Element | null {
  for (const node of children) {
    if (node.type === "element") {
      if (node.tagName === "img") {
        return node;
      }
      const nested = findFirstImage(node.children);
      if (nested) {
        return nested;
      }
    }
  }
  return null;
}

function rehypeRestrictImages({ mediaBaseUrl }: { mediaBaseUrl: string }) {
  return (tree: Root) => {
    pruneImages(tree, `${mediaBaseUrl}/`);
    const first = findFirstImage(tree.children);
    if (first) {
      first.properties = { ...first.properties, dataFirst: "true" };
    }
  };
}

export async function markdownToHast(
  source: string,
  mediaBaseUrl: string,
): Promise<Root> {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSanitize)
    .use(rehypeRestrictImages, { mediaBaseUrl });
  return processor.run(processor.parse(source));
}
