import { LOCALES, SOURCE_LOCALE } from "./config";
import type { Locale } from "./config";
import { localizedPath } from "./routing";

function languageAlternates(path: string, locales: ReadonlyArray<Locale>) {
  return Object.fromEntries(
    locales.map((locale) => [locale, localizedPath(locale, path)]),
  );
}

export function homeAlternates(locale: Locale) {
  return {
    canonical: localizedPath(locale),
    languages: { ...languageAlternates("/", LOCALES), "x-default": "/" },
  };
}

export function sourcePostAlternates(slug: string) {
  const path = `/posts/${slug}`;
  return {
    canonical: localizedPath(SOURCE_LOCALE, path),
    languages: languageAlternates(path, [SOURCE_LOCALE]),
  };
}
