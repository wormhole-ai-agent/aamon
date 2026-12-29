import { env } from "cloudflare:workers";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import type { ComponentProps } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { MarkdownImage } from "@/components/markdown-image";
import { markdownToHast } from "@/lib/markdown";

function FocusablePre(props: ComponentProps<"pre">) {
  return <pre tabIndex={0} {...props} />;
}

export async function MarkdownContent({
  source,
  lang,
  className = "prose max-w-none break-words",
}: {
  source: string;
  lang?: string;
  className?: string;
}) {
  const tree = await markdownToHast(source, env.MEDIA_BASE_URL);
  return (
    <article lang={lang} className={className}>
      {toJsxRuntime(tree, {
        Fragment,
        jsx,
        jsxs,
        components: { img: MarkdownImage, pre: FocusablePre },
      })}
    </article>
  );
}
