import { renderMarkdown } from "@/lib/markdown";

export async function MarkdownContent({
  source,
  lang,
}: {
  source: string;
  lang?: string;
}) {
  const html = await renderMarkdown(source);
  return (
    <article
      lang={lang}
      className="prose dark:prose-invert max-w-none break-words"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
