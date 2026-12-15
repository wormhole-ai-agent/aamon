import { z } from "zod";
import type { ErrorCode } from "./i18n/dictionaries";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-+|-+$/g, "")
    .slice(0, 80);
}

export const postInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "title-required" satisfies ErrorCode)
    .max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .max(100)
    .refine(
      (value) => value === "" || SLUG_PATTERN.test(value),
      "slug-invalid" satisfies ErrorCode,
    ),
  excerpt: z.string().trim().max(300),
  content: z.string().max(200_000),
  status: z.enum(["draft", "published"]),
});

export type PostInput = z.infer<typeof postInputSchema>;

const FIELD_ERRORS: ReadonlyArray<ErrorCode> = [
  "title-required",
  "slug-invalid",
];

function toErrorCode(message: string | undefined): ErrorCode {
  return FIELD_ERRORS.find((code) => code === message) ?? "invalid";
}

export function parsePostForm(formData: FormData) {
  const result = postInputSchema.safeParse({
    title: formData.get("title") ?? "",
    slug: formData.get("slug") ?? "",
    excerpt: formData.get("excerpt") ?? "",
    content: formData.get("content") ?? "",
    status: formData.get("status") ?? "draft",
  });
  if (!result.success) {
    const issue = result.error.issues[0];
    const key = issue?.path[0];
    return {
      ok: false as const,
      error: toErrorCode(issue?.message),
      field:
        key === "title"
          ? ("title" as const)
          : key === "slug"
            ? ("slug" as const)
            : ("form" as const),
    };
  }
  const slug =
    result.data.slug ||
    slugify(result.data.title) ||
    `post-${crypto.randomUUID().slice(0, 8)}`;
  return { ok: true as const, data: { ...result.data, slug } };
}

export function parseId(value: FormDataEntryValue | null): number | null {
  const id = typeof value === "string" ? Number(value) : Number.NaN;
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}
