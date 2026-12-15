"use client";

import { createContext, use } from "react";
import { FALLBACK_LOCALE } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

const LocaleContext = createContext<Locale>(FALLBACK_LOCALE);

export function I18nProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export function useLocale(): Locale {
  return use(LocaleContext);
}

export function useDictionary() {
  return getDictionary(use(LocaleContext));
}
