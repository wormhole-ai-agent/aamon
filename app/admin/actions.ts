"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { isAdminAuthorized } from "@/lib/access";
import { renderMarkdown } from "@/lib/markdown";
import { parsePostForm } from "@/lib/post-input";
import { createPost, deletePost, updatePost } from "@/lib/posts";

async function requireAdmin() {
  if (!(await isAdminAuthorized(await headers()))) {
    throw new Error("Unauthorized");
  }
}

export type SavePostState = {
  error: string;
  field: "title" | "slug" | "form";
  values: Record<string, string>;
} | null;

function submittedValues(formData: FormData): Record<string, string> {
  return Object.fromEntries(
    ["title", "slug", "excerpt"].map((key) => [
      key,
      String(formData.get(key) ?? ""),
    ]),
  );
}

export async function savePost(
  _prev: SavePostState,
  formData: FormData,
): Promise<SavePostState> {
  await requireAdmin();
  const parsed = parsePostForm(formData);
  if (!parsed.ok) {
    return {
      error: parsed.error,
      field: parsed.field,
      values: submittedValues(formData),
    };
  }

  const id = Number(formData.get("id"));
  const result = id
    ? await updatePost(getDb(), id, parsed.data)
    : await createPost(getDb(), parsed.data);
  if (!result.ok) {
    const slugTaken = result.reason === "slug-taken";
    return {
      error: slugTaken ? "此網址已被使用" : "找不到文章",
      field: slugTaken ? ("slug" as const) : ("form" as const),
      values: submittedValues(formData),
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
