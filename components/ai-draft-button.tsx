"use client";

import { useAdminDictionary } from "@/components/admin-dictionary";
import { SparklesIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { translateDraft } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n/config";
import type { ErrorCode } from "@/lib/i18n/dictionaries";
import type { Translation } from "@/lib/post-input";

type AiDraftButtonProps = {
  source: Translation;
  from: Locale;
  to: Locale;
  onDraft: (translation: Translation) => void;
};

export function AiDraftButton({
  source,
  from,
  to,
  onDraft,
}: AiDraftButtonProps) {
  const { editor, errors } = useAdminDictionary().admin;
  const [error, setError] = useState<ErrorCode | null>(null);
  const [pending, startTransition] = useTransition();

  function onClick() {
    startTransition(async () => {
      try {
        const result = await translateDraft(source, from, to);
        if (result.ok) {
          setError(null);
          onDraft(result.translation);
        } else {
          setError(result.error);
        }
      } catch {
        setError("translate-failed");
      }
    });
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        title={editor.aiDraftHint}
        disabled={pending}
        onClick={onClick}
      >
        <SparklesIcon />
        {pending ? editor.translating : editor.aiDraft}
      </Button>
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {errors[error]}
        </p>
      )}
    </div>
  );
}
