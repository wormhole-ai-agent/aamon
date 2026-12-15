"use server";

import { env } from "cloudflare:workers";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { isAdminAuthorized } from "@/lib/access";
import { uploadImage } from "@/lib/media";
import { renderMarkdown } from "@/lib/markdown";
import { parsePostForm } from "@/lib/post-input";
import { createPost, deletePost, updatePost } from "@/lib/posts";

async function requireAdmin() {
  if (!(await isAdminAuthorized(await headers()))) {
    throw new Error("Unauthorized");
  }
}

export type SavePostState = { error: string } | null;

export async function savePost(
  _prev: SavePostState,
  formData: FormData,
): Promise<SavePostState> {
  await requireAdmin();
  const parsed = parsePostForm(formData);
  if (!parsed.ok) {
    return { error: parsed.error };
  }

  const id = Number(formData.get("id"));
  const result = id
    ? await updatePost(getDb(), id, parsed.data)
    : await createPost(getDb(), parsed.data);
  if (!result.ok) {
    return {
      error: result.reason === "slug-taken" ? "此網址已被使用" : "找不到文章",
    };
  }
  redirect("/admin");
}

export async function removePost(formData: FormData) {
  await requireAdmin();
  await deletePost(getDb(), Number(formData.get("id")));
  redirect("/admin");
}

export async function previewMarkdown(source: string): Promise<string> {
  await requireAdmin();
  return renderMarkdown(source);
}

export type UploadState = { url: string } | { error: string };

export async function uploadImageAction(
  formData: FormData,
): Promise<UploadState> {
  await requireAdmin();
  const file = formData.get("file");
  if (typeof file === "string" || file === null) {
    return { error: "請選擇檔案" };
  }
  const result = await uploadImage(env.MEDIA, file);
  if (!result.ok) {
    return { error: result.error };
  }
  return { url: `${env.MEDIA_BASE_URL}/${result.key}` };
}
