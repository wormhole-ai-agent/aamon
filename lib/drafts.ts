import type { Db } from "../db";
import { parsePostInput } from "./post-input";
import type { PostFormError } from "./post-input";
import { createPost } from "./posts";

export type CreateDraftResult =
  | { ok: true; id: number; slug: string }
  | { ok: false; status: 400; form: PostFormError }
  | { ok: false; status: 409 | 500; error: "slug-taken" | "not-found" };

export async function createDraft(
  db: Db,
  raw: unknown,
): Promise<CreateDraftResult> {
  const parsed = parsePostInput({
    ...(typeof raw === "object" ? raw : null),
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
