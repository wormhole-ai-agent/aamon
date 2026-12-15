"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { previewMarkdown, savePost } from "@/app/admin/actions";
import { useDictionary } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { Post } from "@/db/schema";
import type { ErrorCode } from "@/lib/i18n/dictionaries";

export function PostEditor({ post }: { post?: Post }) {
  const [state, action, saving] = useActionState(savePost, null);
  const [content, setContent] = useState(post?.content ?? "");
  const [previewHtml, setPreviewHtml] = useState("");
  const [uploadError, setUploadError] = useState<ErrorCode | null>(null);
  const [busy, startTransition] = useTransition();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { admin } = useDictionary();
  const { editor, errors } = admin;

  function onTabChange(tab: string | number | null) {
    if (tab !== "preview") {
      return;
    }
    startTransition(async () => setPreviewHtml(await previewMarkdown(content)));
  }

  function onUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    const at = textareaRef.current?.selectionStart ?? null;
    const body = new FormData();
    body.set("file", file);
    startTransition(async () => {
      try {
        const response = await fetch("/admin/upload", { method: "POST", body });
        const result: { url?: string; error?: ErrorCode } = await response.json();
        if (!response.ok || !result.url) {
          setUploadError(result.error ?? "upload-failed");
          return;
        }
        setUploadError(null);
        const image = `![](${result.url})`;
        setContent((prev) => {
          const index = at ?? prev.length;
          return `${prev.slice(0, index)}${image}${prev.slice(index)}`;
        });
      } catch {
        setUploadError("upload-retry");
      } finally {
        input.value = "";
      }
    });
  }

  const fieldError = (field: "title" | "slug") =>
    state?.field === field ? (
      <p role="alert" className="text-destructive text-sm">
        {errors[state.error]}
      </p>
    ) : null;

  return (
    <form action={action} className="flex flex-col gap-4">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="content" value={content} />

      <div className="flex flex-col gap-2">
        <Label htmlFor="title">{editor.title}</Label>
        <Input
          id="title"
          name="title"
          defaultValue={state?.values.title ?? post?.title}
          required
        />
        {fieldError("title")}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="slug">{editor.slug}</Label>
        <Input
          id="slug"
          name="slug"
          defaultValue={state?.values.slug ?? post?.slug}
          placeholder="my-post"
        />
        {fieldError("slug")}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="excerpt">{editor.excerpt}</Label>
        <Input
          id="excerpt"
          name="excerpt"
          defaultValue={state?.values.excerpt ?? post?.excerpt}
        />
      </div>

      <Tabs defaultValue="write" onValueChange={onTabChange}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TabsList>
            <TabsTrigger value="write">{editor.write}</TabsTrigger>
            <TabsTrigger value="preview">{editor.preview}</TabsTrigger>
          </TabsList>
          <div className="w-64">
            <Input
              type="file"
              accept="image/*"
              onChange={onUpload}
              disabled={busy}
            />
          </div>
        </div>
        <TabsContent value="write">
          <Textarea
            ref={textareaRef}
            aria-label={editor.content}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={20}
          />
        </TabsContent>
        <TabsContent value="preview">
          {busy && (
            <p role="status" className="text-muted-foreground text-sm">
              {editor.loading}
            </p>
          )}
          <article
            className="prose dark:prose-invert max-w-none rounded-lg border p-4 break-words"
            dangerouslySetInnerHTML={{ __html: previewHtml }}
          />
        </TabsContent>
      </Tabs>

      {uploadError && (
        <p role="alert" className="text-destructive text-sm">
          {errors[uploadError]}
        </p>
      )}
      {state?.field === "form" && (
        <p role="alert" className="text-destructive text-sm">
          {errors[state.error]}
        </p>
      )}

      <div className="flex gap-2">
        <Button
          type="submit"
          name="status"
          value="draft"
          variant="outline"
          disabled={saving}
        >
          {editor.saveDraft}
        </Button>
        <Button type="submit" name="status" value="published" disabled={saving}>
          {editor.publish}
        </Button>
      </div>
    </form>
  );
}
