import type { Db } from "../db";
import { getCategoryBySlug } from "./categories";
import { parsePostInput } from "./post-input";
import type { PostFormError } from "./post-input";
import { createPost, getById, updatePost } from "./posts";

const CATEGORY_INVALID: PostFormError = {
  error: "category-invalid",
  field: "category",
};

type CategoryChoice =
  { ok: true; categoryId?: number | null } | { ok: false; form: PostFormError };

async function resolveCategory(db: Db, body: object): Promise<CategoryChoice> {
  if (!("category" in body)) {
    return { ok: true };
  }
  if (body.category === null || body.category === "") {
    return { ok: true, categoryId: null };
  }
  const category =
    typeof body.category === "string"
      ? await getCategoryBySlug(db, body.category)
      : null;
  return category
    ? { ok: true, categoryId: category.id }
    : { ok: false, form: CATEGORY_INVALID };
}

export type CreateDraftResult =
  | { ok: true; id: number; slug: string }
  | { ok: false; status: 400; form: PostFormError }
  | {
      ok: false;
      status: 409 | 500;
      error: "slug-taken" | "slug-locked" | "not-found" | "category-not-found";
    };

export async function createDraft(
  db: Db,
  raw: unknown,
): Promise<CreateDraftResult> {
  const body = typeof raw === "object" && raw !== null ? raw : {};
  const category = await resolveCategory(db, body);
  if (!category.ok) {
    return { ok: false, status: 400, form: category.form };
  }
  const parsed = parsePostInput({
    ...body,
    categoryId: category.categoryId ?? null,
    status: "draft",
  });
  if (!parsed.ok) {
    return {
      ok: false,
      status: 400,
      form: { error: parsed.error, field: parsed.field, locale: parsed.locale },
    };
  }
  const result = await createPost(db, parsed.data);
  if (!result.ok) {
    return {
      ok: false,
      status: result.reason === "slug-taken" ? 409 : 500,
      error: result.reason,
    };
  }
  return { ok: true, id: result.post.id, slug: result.post.slug };
}

export type UpdateDraftResult =
  | { ok: true; id: number; slug: string }
  | { ok: false; status: 400; form: PostFormError }
  | {
      ok: false;
      status: 404 | 409;
      error:
        | "not-found"
        | "not-draft"
        | "slug-taken"
        | "slug-locked"
        | "category-not-found";
    };

export async function updateDraft(
  db: Db,
  id: number,
  raw: unknown,
): Promise<UpdateDraftResult> {
  const current = await getById(db, id);
  if (!current) {
    return { ok: false, status: 404, error: "not-found" };
  }
  if (current.status !== "draft") {
    return { ok: false, status: 409, error: "not-draft" };
  }
  const body = typeof raw === "object" && raw !== null ? raw : {};
  const category = await resolveCategory(db, body);
  if (!category.ok) {
    return { ok: false, status: 400, form: category.form };
  }
  const incoming =
    "translations" in body &&
    typeof body.translations === "object" &&
    body.translations !== null
      ? body.translations
      : {};
  const parsed = parsePostInput(
    {
      slug: current.slug,
      sourceLocale: current.sourceLocale,
      ...body,
      categoryId:
        category.categoryId === undefined
          ? current.categoryId
          : category.categoryId,
      translations: { ...current.translations, ...incoming },
      status: "draft",
    },
    current.slug,
  );
  if (!parsed.ok) {
    return {
      ok: false,
      status: 400,
      form: { error: parsed.error, field: parsed.field, locale: parsed.locale },
    };
  }
  const result = await updatePost(db, id, parsed.data);
  if (!result.ok) {
    return {
      ok: false,
      status: result.reason === "slug-taken" ? 409 : 404,
      error: result.reason,
    };
  }
  return { ok: true, id: result.post.id, slug: result.post.slug };
}

export type PublishDraftResult =
  | { ok: true; id: number; slug: string }
  | {
      ok: false;
      status: 404 | 409;
      error: "not-found" | "slug-taken" | "slug-locked" | "category-not-found";
    };

export async function publishDraft(
  db: Db,
  id: number,
): Promise<PublishDraftResult> {
  const current = await getById(db, id);
  if (!current) {
    return { ok: false, status: 404, error: "not-found" };
  }
  if (current.status === "published") {
    return { ok: true, id, slug: current.slug };
  }
  const result = await updatePost(db, id, { ...current, status: "published" });
  if (!result.ok) {
    return {
      ok: false,
      status: result.reason === "not-found" ? 404 : 409,
      error: result.reason,
    };
  }
  return { ok: true, id, slug: result.post.slug };
}
