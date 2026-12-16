import type { ElementContent, Root, RootContent } from "hast";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

export type XArticleImage = { url: string; alt: string };

export type XArticle = {
  html: string;
  coverUrl: string | null;
  images: Array<XArticleImage>;
};

const parser = unified().use(remarkParse).use(remarkGfm);
const renderer = unified()
  .use(remarkRehype)
  .use(rehypeSanitize)
  .use(rehypeStringify);

const HEADING = /^h[1-6]$/;

function element(
  tagName: string,
  children: Array<ElementContent>,
): ElementContent {
  return { type: "element", tagName, properties: {}, children };
}

function textOf(node: RootContent): string {
  if (node.type === "text") {
    return node.value;
  }
  return node.type === "element" ? node.children.map(textOf).join("") : "";
}

function paragraph(value: string): ElementContent {
  return element("p", [{ type: "text", value }]);
}

function imageOf(node: RootContent): XArticleImage | null {
  if (node.type !== "element" || node.tagName !== "img") {
    return null;
  }
  const { src, alt } = node.properties;
  return typeof src === "string"
    ? { url: src, alt: typeof alt === "string" ? alt : "" }
    : null;
}

function takeCover(root: Root): string | null {
  const first = root.children.find(
    (node) => node.type === "element" || textOf(node).trim() !== "",
  );
  if (first?.type !== "element" || first.tagName !== "p") {
    return null;
  }
  const [only, ...rest] = first.children;
  const cover = only ? imageOf(only) : null;
  if (!cover || rest.length > 0) {
    return null;
  }
  root.children = root.children.filter((node) => node !== first);
  return cover.url;
}

function convert(
  nodes: Array<RootContent>,
  images: Array<XArticleImage>,
): Array<ElementContent> {
  return nodes.flatMap((node): Array<ElementContent> => {
    if (node.type === "doctype") {
      return [];
    }
    if (node.type !== "element") {
      return [node];
    }
    const image = imageOf(node);
    if (image) {
      images.push(image);
      return [{ type: "text", value: `[圖片：${image.alt}]` }];
    }
    if (HEADING.test(node.tagName)) {
      const level = Number(node.tagName.slice(1)) <= 2 ? "h1" : "h2";
      return [element(level, convert(node.children, images))];
    }
    if (node.tagName === "pre") {
      const lines = textOf(node)
        .split("\n")
        .filter((line) => line.trim() !== "");
      return [element("blockquote", lines.map(paragraph))];
    }
    if (node.tagName === "code") {
      return [{ type: "text", value: textOf(node) }];
    }
    if (node.tagName === "hr") {
      return [paragraph("[分隔線]")];
    }
    if (node.tagName === "table") {
      return [paragraph("[表格]")];
    }
    return [{ ...node, children: convert(node.children, images) }];
  });
}

export async function toXArticle(markdown: string): Promise<XArticle> {
  const hast = await renderer.run(parser.parse(markdown));
  const coverUrl = takeCover(hast);
  const images: Array<XArticleImage> = [];
  hast.children = convert(hast.children, images);
  return { html: renderer.stringify(hast), coverUrl, images };
}
