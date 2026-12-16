"use server";

import { env } from "cloudflare:workers";
import { redirect } from "next/navigation";
import { getDb } from "@/db";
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
