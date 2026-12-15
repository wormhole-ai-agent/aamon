import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";
import { isLocale, LOCALE_COOKIE, negotiateLocale } from "./config";
import type { Locale } from "./config";

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function resolveLocaleParam(
  params: LocaleParams["params"],
): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  return locale;
}

export const getRequestLocale = cache(async (): Promise<Locale> => {
  const cookieLocale = (await cookies()).get(LOCALE_COOKIE)?.value;
  if (isLocale(cookieLocale)) {
    return cookieLocale;
  }
  return negotiateLocale((await headers()).get("accept-language"));
});
