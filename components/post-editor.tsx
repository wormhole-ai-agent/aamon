"use client";

import { useActionState, useRef, useState, useTransition } from "react";
import {
  previewMarkdown,
  savePost,
  uploadImageAction,
} from "@/app/admin/actions";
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
    const body = new FormData();
    body.set("file", file);
    startTransition(async () => {
      const result = await uploadImageAction(body);
      input.value = "";
      if ("error" in result) {
        setUploadError(result.error);
        return;
      }
      setUploadError(null);
      const at = textareaRef.current?.selectionStart ?? content.length;
      setContent(
        `${content.slice(0, at)}![](${result.url})${content.slice(at)}`,
      );
    });
  }

  return (
    <form action={action} className="flex flex-col gap-4">
      {post && <input type="hidden" name="id" value={post.id} />}
      <input type="hidden" name="content" value={content} />

      <div className="flex flex-col gap-2">
        <Label htmlFor="title">標題</Label>
        <Input id="title" name="title" defaultValue={post?.title} required />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="slug">網址（留空自動產生）</Label>
        <Input
          id="slug"
          name="slug"
          defaultValue={post?.slug}
          placeholder="my-post"
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="excerpt">摘要</Label>
        <Input id="excerpt" name="excerpt" defaultValue={post?.excerpt} />
      </div>

      <Tabs defaultValue="write" onValueChange={onTabChange}>
        <div className="flex items-center justify-between">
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
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={20}
          />
        </TabsContent>
        <TabsContent value="preview">
          <article
            className="prose max-w-none rounded-lg border p-4"
            dangerouslySetInnerHTML={{ __html: previewHtml }}
          />
        </TabsContent>
      </Tabs>

      {uploadError && <p className="text-destructive text-sm">{uploadError}</p>}
      {state?.error && (
        <p className="text-destructive text-sm">{state.error}</p>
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
