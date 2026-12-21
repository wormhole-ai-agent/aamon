import type { Locale } from "./i18n/config";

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
