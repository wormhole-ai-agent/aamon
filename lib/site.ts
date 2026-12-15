import { LOCALE_META } from "./i18n/config";
import type { Locale } from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";

export const SITE_URL = "https://www.aamon.cc";
export const SITE_NAME = "Aamon";
export const AUTHOR_NAME = "Aamon";

export function siteTitle(locale: Locale): string {
  return `${SITE_NAME} — ${getDictionary(locale).site.tagline}`;
}

export function openGraphBase(locale: Locale) {
  return { siteName: SITE_NAME, locale: LOCALE_META[locale].openGraph };
}
