"use server";

import { env } from "cloudflare:workers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/lib/categories";
import { parseCategoryForm } from "@/lib/category-input";
import type { CategoryFormError } from "@/lib/category-input";
import { renderMarkdown } from "@/lib/markdown";
import { toXArticle } from "@/lib/x-article";
import type { XArticle } from "@/lib/x-article";
import { isLocale } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import type { ErrorCode } from "@/lib/i18n/dictionaries";
import { parseId, parsePostForm, translationSchema } from "@/lib/post-input";
import type { Translation } from "@/lib/post-input";
import type { PostFormError } from "@/lib/post-input";
import { requireAdmin } from "@/lib/require-admin";
import { createPost, deletePost, getById, updatePost } from "@/lib/posts";
import { translatePost, workersAiGenerator } from "@/lib/translate";

function revalidateSite() {
  revalidatePath("/", "layout");
}

export type SavePostState =
  (PostFormError & { values: { slug: string } }) | null;

function submittedValues(formData: FormData) {
  return { slug: String(formData.get("slug") ?? "") };
}

export async function savePost(
  _prev: SavePostState,
  formData: FormData,
): Promise<SavePostState> {
  await requireAdmin();
  const rawId = formData.get("id");
  const id = parseId(rawId);
  const slugBlank = String(formData.get("slug") ?? "").trim() === "";
  const current = id !== null && slugBlank ? await getById(getDb(), id) : null;
  const parsed = parsePostForm(formData, current?.slug);
  if (!parsed.ok) {
    return {
      error: parsed.error,
      field: parsed.field,
      locale: parsed.locale,
      values: submittedValues(formData),
    };
  }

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
    return {
      ...saveFailure(result.reason),
      values: submittedValues(formData),
    };
  }
  revalidateSite();
  redirect("/admin");
}

function saveFailure(
  reason: "slug-taken" | "not-found" | "category-not-found",
): PostFormError {
  switch (reason) {
    case "slug-taken":
      return { error: "slug-taken", field: "slug" };
    case "category-not-found":
      return { error: "category-invalid", field: "category" };
    case "not-found":
      return { error: "not-found", field: "form" };
  }
}

export async function removePost(formData: FormData) {
  await requireAdmin();
  const id = parseId(formData.get("id"));
  if (id !== null) {
    await deletePost(getDb(), id);
    revalidateSite();
  }
  redirect("/admin");
}

export async function previewMarkdown(source: string): Promise<string> {
  await requireAdmin();
  return renderMarkdown(source);
}

export async function exportXArticle(source: string): Promise<XArticle> {
  await requireAdmin();
  return toXArticle(source);
}

export type TranslateDraftResult =
  { ok: true; translation: Translation } | { ok: false; error: ErrorCode };

export async function translateDraft(
  source: Translation,
  from: Locale,
  to: Locale,
): Promise<TranslateDraftResult> {
  await requireAdmin();
  const parsed = translationSchema.safeParse(source);
  if (!parsed.success || !isLocale(from) || !isLocale(to) || from === to) {
    return { ok: false, error: "invalid" };
  }
  if (parsed.data.title === "" && parsed.data.content.trim() === "") {
    return { ok: false, error: "source-empty" };
  }
  const ai = "AI" in env ? env.AI : undefined;
  if (!ai) {
    return { ok: false, error: "translate-failed" };
  }
  try {
    const translation = await translatePost(
      parsed.data,
      from,
      to,
      workersAiGenerator(ai),
    );
    return { ok: true, translation };
  } catch {
    return { ok: false, error: "translate-failed" };
  }
}

export type SaveCategoryState =
  (CategoryFormError & { values: { slug: string } }) | null;

export async function saveCategory(
  _prev: SaveCategoryState,
  formData: FormData,
): Promise<SaveCategoryState> {
  await requireAdmin();
  const rawId = formData.get("id");
  const id = parseId(rawId);
  const values = { slug: String(formData.get("slug") ?? "") };
  const parsed = parseCategoryForm(formData);
  if (!parsed.ok) {
    return { error: parsed.error, field: parsed.field, values };
  }
  if (rawId && id === null) {
    return { error: "category-invalid", field: "form", values };
  }
  const result =
    id === null
      ? await createCategory(getDb(), parsed.data)
      : await updateCategory(getDb(), id, parsed.data);
  if (!result.ok) {
    return result.reason === "slug-taken"
      ? { error: "slug-taken", field: "slug", values }
      : { error: "category-invalid", field: "form", values };
  }
  revalidateSite();
  redirect("/admin/categories");
}

export async function removeCategory(formData: FormData) {
  await requireAdmin();
  const id = parseId(formData.get("id"));
  if (id !== null) {
    await deleteCategory(getDb(), id);
    revalidateSite();
  }
  redirect("/admin/categories");
}
