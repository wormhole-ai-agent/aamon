"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import { isAdminAuthorized } from "@/lib/access";
import type { ErrorCode } from "@/lib/i18n/dictionaries";
import { renderMarkdown } from "@/lib/markdown";
import { parseId, parsePostForm } from "@/lib/post-input";
import { createPost, deletePost, updatePost } from "@/lib/posts";

async function requireAdmin() {
  if (!(await isAdminAuthorized(await headers()))) {
    throw new Error("Unauthorized");
  }
}

export type SavePostState = {
  error: ErrorCode;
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

  const rawId = formData.get("id");
  const id = parseId(rawId);
  if (rawId && id === null) {
    return {
      error: "not-found",
      field: "form",
      values: submittedValues(formData),
    };
  }
  const result =
    id === null
      ? await createPost(getDb(), parsed.data)
      : await updatePost(getDb(), id, parsed.data);
  if (!result.ok) {
    const slugTaken = result.reason === "slug-taken";
    return {
      error: slugTaken ? "slug-taken" : "not-found",
      field: slugTaken ? ("slug" as const) : ("form" as const),
      values: submittedValues(formData),
    };
  }
  redirect("/admin");
}

export async function removePost(formData: FormData) {
  await requireAdmin();
  const id = parseId(formData.get("id"));
  if (id !== null) {
    await deletePost(getDb(), id);
  }
  redirect("/admin");
}

export async function previewMarkdown(source: string): Promise<string> {
  await requireAdmin();
  return renderMarkdown(source);
}
