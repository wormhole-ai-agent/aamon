import { z } from "zod";
import { isLocale, LOCALES } from "./i18n/config";
import type { Locale } from "./i18n/config";
import type { ErrorCode } from "./i18n/dictionaries";

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const TRANSLATION_FIELDS = ["title", "excerpt", "content"] as const;

export type TranslationField = (typeof TRANSLATION_FIELDS)[number];

export function translationFieldName(
  field: TranslationField,
  locale: Locale,
): string {
  return `${field}.${locale}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replaceAll(/\p{M}+/gu, "")
    .replaceAll(/[^a-z0-9]+/g, "-")
    .slice(0, 80)
    .replaceAll(/^-+|-+$/g, "");
}

export const translationSchema = z.object({
  title: z.string().trim().max(200),
  excerpt: z.string().trim().max(300),
  content: z.string().max(200_000),
});

export type Translation = z.infer<typeof translationSchema>;

export type Translations = Partial<Record<Locale, Translation>>;

const postInputSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .max(100)
      .refine(
        (value) => value === "" || SLUG_PATTERN.test(value),
        "slug-invalid" satisfies ErrorCode,
      )
      .default(""),
    status: z.enum(["draft", "published"]),
    categoryId: z.number().int().positive().nullable().default(null),
    sourceLocale: z.enum(LOCALES),
    translations: z.object(
      Object.fromEntries(
        LOCALES.map((locale) => [locale, translationSchema.optional()]),
      ),
    ),
  })
  .superRefine((input, context) => {
    for (const locale of LOCALES) {
      const translation = input.translations[locale];
      const required =
        locale === input.sourceLocale || !isEmptyTranslation(translation);
      if (required && !translation?.title) {
        context.addIssue({
          code: "custom",
          message: "title-required" satisfies ErrorCode,
          path: ["translations", locale, "title"],
        });
      }
    }
  });

export type PostInput = {
  slug: string;
  status: "draft" | "published";
  sourceLocale: Locale;
  categoryId: number | null;
  translations: Translations;
};

export type PostFormError = {
  error: ErrorCode;
  field: "title" | "slug" | "category" | "form";
  locale?: Locale;
};

function isEmptyTranslation(translation: Translation | undefined): boolean {
  return TRANSLATION_FIELDS.every((field) => !translation?.[field]);
}

const FIELD_ERRORS: ReadonlyArray<ErrorCode> = [
  "title-required",
  "slug-invalid",
];

function toFormError(issue: z.core.$ZodIssue | undefined): PostFormError {
  const error =
    FIELD_ERRORS.find((code) => code === issue?.message) ?? "invalid";
  const [key, locale] = issue?.path ?? [];
  if (key === "slug") {
    return { error, field: "slug" };
  }
  if (key === "categoryId") {
    return { error: "category-invalid", field: "category" };
  }
  if (key === "translations" && isLocale(locale)) {
    return { error, field: "title", locale };
  }
  return { error, field: "form" };
}

function readTranslations(formData: FormData) {
  return Object.fromEntries(
    LOCALES.map((locale) => [
      locale,
      Object.fromEntries(
        TRANSLATION_FIELDS.map((field) => [
          field,
          formData.get(translationFieldName(field, locale)) ?? "",
        ]),
      ),
    ]),
  );
}

export function parsePostInput(
  raw: unknown,
  currentSlug?: string,
): { ok: true; data: PostInput } | ({ ok: false } & PostFormError) {
  const result = postInputSchema.safeParse(raw);
  if (!result.success) {
    return { ok: false, ...toFormError(result.error.issues[0]) };
  }
  const { slug, status, sourceLocale, categoryId } = result.data;
  const translations: Translations = Object.fromEntries(
    LOCALES.flatMap((locale) => {
      const translation = result.data.translations[locale];
      return translation && !isEmptyTranslation(translation)
        ? [[locale, translation]]
        : [];
    }),
  );
  const generatedSlug =
    slug ||
    currentSlug ||
    slugify(translations.en?.title ?? "") ||
    slugify(translations[sourceLocale]?.title ?? "") ||
    `post-${crypto.randomUUID().slice(0, 8)}`;
  return {
    ok: true,
    data: {
      slug: generatedSlug,
      status,
      sourceLocale,
      categoryId,
      translations,
    },
  };
}

export function parsePostForm(formData: FormData, currentSlug?: string) {
  return parsePostInput(
    {
      slug: formData.get("slug") ?? "",
      status: formData.get("status") ?? "draft",
      sourceLocale: formData.get("sourceLocale") ?? "",
      categoryId: parseId(formData.get("categoryId")),
      translations: readTranslations(formData),
    },
    currentSlug,
  );
}

export function parseId(value: FormDataEntryValue | null): number | null {
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) {
    return null;
  }
  const id = Number(value);
  return Number.isSafeInteger(id) ? id : null;
}
