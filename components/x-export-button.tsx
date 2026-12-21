"use client";

import { useAdminDictionary } from "@/components/admin-dictionary";
import { ClipboardCopyIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { exportXArticle } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import type { XArticle } from "@/lib/x-article";

type Outcome = { article: XArticle } | { failed: true };

async function copyArticle(source: string): Promise<Outcome> {
  try {
    const exported = exportXArticle(source);
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/html": exported.then(
          (article) => new Blob([article.html], { type: "text/html" }),
        ),
      }),
    ]);
    return { article: await exported };
  } catch {
    return { failed: true };
  }
}

export function XExportButton({ source }: { source: string }) {
  const { editor } = useAdminDictionary().admin;
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-1">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={pending}
        onClick={() =>
          startTransition(async () => setOutcome(await copyArticle(source)))
        }
      >
        <ClipboardCopyIcon />
        {editor.xCopy}
      </Button>
      {outcome && "failed" in outcome && (
        <p role="alert" className="text-destructive text-sm">
          {editor.xCopyFailed}
        </p>
      )}
      {outcome && "article" in outcome && (
        <div role="status" className="text-muted-foreground text-sm">
          <p>{editor.xCopied}</p>
          {outcome.article.coverUrl && (
            <p className="break-all">
              {editor.xCover}：{outcome.article.coverUrl}
            </p>
          )}
          {outcome.article.images.length > 0 && (
            <>
              <p>{editor.xImages}</p>
              <ol className="list-decimal pl-5 break-all">
                {outcome.article.images.map((image) => (
                  <li key={image.url}>
                    {image.alt} {image.url}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      )}
    </div>
  );
}
