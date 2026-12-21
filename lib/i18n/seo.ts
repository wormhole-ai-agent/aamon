import { FALLBACK_LOCALE, LOCALE_META, LOCALES } from "./config";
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

export const ABOUT_PATH = "/about";

function feedTypes(locale: Locale) {
  return {
    "application/rss+xml": `${localizedPath(locale)}/feed.xml`,
  };
}

export function homeAlternates(locale: Locale) {
  return {
    canonical: localizedPath(locale),
    types: feedTypes(locale),
    languages: {
      ...languageAlternates("/", LOCALES),
      "x-default": localizedPath(FALLBACK_LOCALE),
    },
  };
}

export function aboutAlternates(locale: Locale) {
  return {
    canonical: localizedPath(locale, ABOUT_PATH),
    languages: {
      ...languageAlternates(ABOUT_PATH, LOCALES),
      "x-default": localizedPath(FALLBACK_LOCALE, ABOUT_PATH),
    },
  };
}

export function categoryPath(slug: string): string {
  return `/categories/${slug}`;
}

export function categoryAlternates(locale: Locale, slug: string) {
  const path = categoryPath(slug);
  return {
    canonical: localizedPath(locale, path),
    types: feedTypes(locale),
    languages: {
      ...languageAlternates(path, LOCALES),
      "x-default": localizedPath(FALLBACK_LOCALE, path),
    },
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
    types: feedTypes(post.contentLocale),
    languages: {
      ...languageAlternates(path, post.availableLocales),
      "x-default": localizedPath(post.sourceLocale, path),
    },
  };
}
