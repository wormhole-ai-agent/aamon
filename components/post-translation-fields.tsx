"use client";

import { useAdminDictionary } from "@/components/admin-dictionary";
import { useRef, useState, useTransition } from "react";
import type { ReactNode } from "react";
import { previewMarkdown } from "@/app/admin/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { XExportButton } from "@/components/x-export-button";
import { LOCALE_META } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import type { ErrorCode } from "@/lib/i18n/dictionaries";
import type { Translation } from "@/lib/post-input";

type PostTranslationFieldsProps = {
  locale: Locale;
  value: Translation;
  update: (change: (previous: Translation) => Partial<Translation>) => void;
  titleError: ErrorCode | null;
  actions?: React.ReactNode;
};

type UploadOutcome = { url: string } | { error: string };

async function uploadImage(file: File): Promise<UploadOutcome> {
  const body = new FormData();
  body.set("file", file);
  try {
    const response = await fetch("/admin/api/upload", { method: "POST", body });
    const result: { url?: string; error?: string } = await response.json();
    return response.ok && result.url
      ? { url: result.url }
      : { error: result.error ?? "upload-failed" };
  } catch {
    return { error: "upload-retry" };
  }
}

export function PostTranslationFields({
  locale,
  value,
  update,
  titleError,
  actions,
}: PostTranslationFieldsProps) {
  const { editor, errors } = useAdminDictionary().admin;
  const [preview, setPreview] = useState<ReactNode>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [busy, startTransition] = useTransition();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const id = (field: string) => `${field}-${locale}`;

  function onTabChange(tab: string | number | null) {
    if (tab === "preview") {
      startTransition(async () => {
        try {
          setPreview(await previewMarkdown(value.content));
        } catch {
          setPreview(null);
        }
      });
    }
  }

  function onUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    const at = textareaRef.current?.selectionStart ?? value.content.length;
    startTransition(async () => {
      const result = await uploadImage(file).catch(
        () => ({ error: "upload-retry" }) as const,
      );
      input.value = "";
      if ("error" in result) {
        setUploadError(result.error);
        return;
      }
      setUploadError(null);
      const image = `![](${result.url})`;
      update(({ content }) => ({
        content: `${content.slice(0, at)}${image}${content.slice(at)}`,
      }));
    });
  }

  return (
    <div lang={LOCALE_META[locale].htmlLang} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor={id("title")}>{editor.title}</Label>
        <Input
          id={id("title")}
          value={value.title}
          aria-invalid={titleError !== null}
          aria-describedby={titleError ? id("title-error") : undefined}
          onChange={(event) => {
            const title = event.target.value;
            update(() => ({ title }));
          }}
        />
        {titleError && (
          <p
            id={id("title-error")}
            role="alert"
            className="text-destructive text-sm"
          >
            {errors[titleError]}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={id("excerpt")}>{editor.excerpt}</Label>
        <Input
          id={id("excerpt")}
          value={value.excerpt}
          onChange={(event) => {
            const excerpt = event.target.value;
            update(() => ({ excerpt }));
          }}
        />
      </div>

      <Tabs defaultValue="write" onValueChange={onTabChange}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TabsList>
            <TabsTrigger value="write">{editor.write}</TabsTrigger>
            <TabsTrigger value="preview">{editor.preview}</TabsTrigger>
          </TabsList>
          <div className="flex flex-wrap items-center gap-2">
            {actions}
            <XExportButton source={value.content} />
            <div className="w-64">
              <Input
                type="file"
                accept="image/*"
                aria-label={editor.upload}
                onChange={onUpload}
                disabled={busy}
              />
            </div>
          </div>
        </div>
        <TabsContent value="write">
          <Textarea
            ref={textareaRef}
            aria-label={editor.content}
            value={value.content}
            onChange={(event) => {
              const content = event.target.value;
              update(() => ({ content }));
            }}
            rows={20}
          />
        </TabsContent>
        <TabsContent value="preview">
          {busy && (
            <p role="status" className="text-muted-foreground text-sm">
              {editor.loading}
            </p>
          )}
          {preview}
        </TabsContent>
      </Tabs>

      {uploadError && (
        <p role="alert" className="text-destructive text-sm">
          {Object.entries(errors).find(([code]) => code === uploadError)?.[1] ??
            errors["upload-failed"]}
        </p>
      )}
    </div>
  );
}
