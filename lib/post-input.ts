import { z } from "zod";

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
  title: z.string().trim().min(1, "請輸入標題").max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .max(100)
    .refine(
      (value) => value === "" || SLUG_PATTERN.test(value),
      "網址只能包含小寫英數與連字號",
    ),
  excerpt: z.string().trim().max(300),
  content: z.string().max(200_000),
  status: z.enum(["draft", "published"]),
});

export type PostInput = z.infer<typeof postInputSchema>;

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
      error: issue?.message ?? "輸入有誤",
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
