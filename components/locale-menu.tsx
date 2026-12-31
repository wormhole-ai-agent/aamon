"use client";

import { LanguagesIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { ResponsiveMenu } from "@/components/responsive-menu";
import {
  isLocale,
  LOCALE_COOKIE,
  LOCALE_META,
  LOCALES,
} from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { isAdminPath, swapLocale } from "@/lib/i18n/routing";

const ONE_YEAR = 60 * 60 * 24 * 365;

export const LOCALE_OPTIONS = LOCALES.map((value) => ({
  value,
  label: LOCALE_META[value].label,
}));

export function useLocaleSwitch() {
  const pathname = usePathname();
  const router = useRouter();
  return (next: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
    if (isAdminPath(pathname)) {
      router.refresh();
    } else {
      router.push(`${swapLocale(pathname, next)}${window.location.search}`);
    }
  };
}

export function LocaleMenu() {
  const locale = useLocale();
  const dictionary = useDictionary();
  const switchLocale = useLocaleSwitch();
  return (
    <ResponsiveMenu
      icon={<LanguagesIcon />}
      label={dictionary.preferences.language}
      value={locale}
      options={LOCALE_OPTIONS}
      onValueChange={(next) => {
        if (isLocale(next)) {
          switchLocale(next);
        }
      }}
    />
  );
}
