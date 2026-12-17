"use client";

import { useLocale } from "@/components/i18n-provider";
import { getDictionary } from "@/lib/i18n/dictionaries";

export function useAdminDictionary() {
  return getDictionary(useLocale());
}
