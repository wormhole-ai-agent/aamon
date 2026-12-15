"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import { previewMarkdown, savePost } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { Post } from "@/db/schema";

export function PostEditor({ post }: { post?: Post }) {
  const [state, action, saving] = useActionState(savePost, null);
  const [content, setContent] = useState(post?.content ?? "");
  const [previewHtml, setPreviewHtml] = useState("");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [busy, startTransition] = useTransition();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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
        const result: { url?: string; error?: string } = await response.json();
        if (!response.ok || !result.url) {
          setUploadError(result.error ?? "上傳失敗");
          return;
        }
        setUploadError(null);
        const image = `![](${result.url})`;
        setContent((prev) => {
          const index = at ?? prev.length;
          return `${prev.slice(0, index)}${image}${prev.slice(index)}`;
        });
      } catch {
        setUploadError("上傳失敗，請稍後再試");
      } finally {
        input.value = "";
      }
    });
  }

  const fieldError = (field: "title" | "slug") =>
    state?.field === field ? (
      <p role="alert" className="text-destructive text-sm">
        {state.error}
      </p>
    ) : null;

  return (
    <form action={action} className="flex flex-col gap-4">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="content" value={content} />

      <div className="flex flex-col gap-2">
        <Label htmlFor="title">標題</Label>
        <Input
          id="title"
          name="title"
          defaultValue={state?.values.title ?? post?.title}
          required
        />
        {fieldError("title")}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="slug">網址（留空自動產生）</Label>
        <Input
          id="slug"
          name="slug"
          defaultValue={state?.values.slug ?? post?.slug}
          placeholder="my-post"
        />
        {fieldError("slug")}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="excerpt">摘要</Label>
        <Input
          id="excerpt"
          name="excerpt"
          defaultValue={state?.values.excerpt ?? post?.excerpt}
        />
      </div>

      <Tabs defaultValue="write" onValueChange={onTabChange}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <TabsList>
            <TabsTrigger value="write">編輯</TabsTrigger>
            <TabsTrigger value="preview">預覽</TabsTrigger>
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
            aria-label="內容"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={20}
          />
        </TabsContent>
        <TabsContent value="preview">
          {busy && (
            <p role="status" className="text-muted-foreground text-sm">
              載入中…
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
          {uploadError}
        </p>
      )}
      {state?.field === "form" && (
        <p role="alert" className="text-destructive text-sm">
          {state.error}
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
          儲存草稿
        </Button>
        <Button type="submit" name="status" value="published" disabled={saving}>
          發佈
        </Button>
      </div>
    </form>
  );
}
