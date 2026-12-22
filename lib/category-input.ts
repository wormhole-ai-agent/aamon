import { z } from "zod";
import { LOCALES } from "./i18n/config";
import type { ErrorCode } from "./i18n/dictionaries";
import { SLUG_PATTERN } from "./post-input";

const nameSchema = z
  .string()
  .trim()
  .min(1, "category-names-required" satisfies ErrorCode)
  .max(50);

export const categoryInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "slug-invalid" satisfies ErrorCode)
    .max(100)
    .regex(SLUG_PATTERN, "slug-invalid" satisfies ErrorCode),
  names: z.record(z.enum(LOCALES), nameSchema),
  sortOrder: z.number().int().min(0).max(9999),
});

export type CategoryInput = z.infer<typeof categoryInputSchema>;

export type CategoryFormError = {
  error: ErrorCode;
  field: "slug" | "names" | "form";
};

export function parseCategoryForm(
  formData: FormData,
): { ok: true; data: CategoryInput } | ({ ok: false } & CategoryFormError) {
  const result = categoryInputSchema.safeParse({
    slug: formData.get("slug") ?? "",
    names: Object.fromEntries(
      LOCALES.map((locale) => [locale, formData.get(`name.${locale}`) ?? ""]),
    ),
    sortOrder: Number(formData.get("sortOrder") || 0),
  });
  if (result.success) {
    return { ok: true, data: result.data };
  }
  const [key] = result.error.issues[0]?.path ?? [];
  return key === "slug"
    ? { ok: false, error: "slug-invalid", field: "slug" }
    : key === "names"
      ? { ok: false, error: "category-names-required", field: "names" }
      : { ok: false, error: "invalid", field: "form" };
}
