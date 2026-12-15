import { renderMarkdown } from "@/lib/markdown";

export async function MarkdownContent({ source }: { source: string }) {
  const html = await renderMarkdown(source);
  return (
    <article
      className="prose dark:prose-invert max-w-none break-words"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
