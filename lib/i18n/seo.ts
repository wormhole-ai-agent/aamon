import { LOCALE_META, LOCALES } from "./config";
import type { Locale } from "./config";
import { localizedPath } from "./routing";

export function languageAlternates(
  path: string,
  locales: ReadonlyArray<Locale>,
) {
  return Object.fromEntries(
    locales.map((locale) => [
      LOCALE_META[locale].htmlLang,
      localizedPath(locale, path),
    ]),
  );
}

export function homeAlternates(locale: Locale) {
  return {
    canonical: localizedPath(locale),
    languages: { ...languageAlternates("/", LOCALES), "x-default": "/" },
  };
}

export function postPath(slug: string): string {
  return `/posts/${slug}`;
}

export function postAlternates(post: {
  slug: string;
  sourceLocale: Locale;
  contentLocale: Locale;
  availableLocales: ReadonlyArray<Locale>;
}) {
  const path = postPath(post.slug);
  return {
    canonical: localizedPath(post.contentLocale, path),
    languages: {
      ...languageAlternates(path, post.availableLocales),
      "x-default": localizedPath(post.sourceLocale, path),
    },
  };
}
