import { renderMarkdown } from "@/lib/markdown";

export async function MarkdownContent({ source }: { source: string }) {
  const html = await renderMarkdown(source);
  return (
    <article
      className="prose max-w-none break-words"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
