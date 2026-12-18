import { isLocale, matchLocaleSegment, negotiateLocale } from "./config";
import type { Locale } from "./config";

export type ProxyDecision =
  | { kind: "admin" }
  | { kind: "pass" }
  | { kind: "redirect"; status: 307 | 308; pathname: string };

type ProxyRequest = {
  pathname: string;
  cookieLocale: string | undefined;
  acceptLanguage: string | null;
};

export function isApiPath(pathname: string): boolean {
  return pathname === "/api" || pathname.startsWith("/api/");
}

export function isAdminPath(pathname: string): boolean {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

function splitLocale(pathname: string): { segment: string; rest: string } {
  const [, segment = "", ...rest] = pathname.split("/");
  return { segment, rest: rest.length > 0 ? `/${rest.join("/")}` : "" };
}

export function localizedPath(locale: Locale, path = "/"): string {
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export function swapLocale(pathname: string, locale: Locale): string {
  const { segment, rest } = splitLocale(pathname);
  return isLocale(segment)
    ? `/${locale}${rest}`
    : localizedPath(locale, pathname);
}

export function decideProxy({
  pathname,
  cookieLocale,
  acceptLanguage,
}: ProxyRequest): ProxyDecision {
  if (isAdminPath(pathname)) {
    return { kind: "admin" };
  }
  if (isApiPath(pathname)) {
    return { kind: "pass" };
  }
  const { segment, rest } = splitLocale(pathname);
  if (isLocale(segment)) {
    return { kind: "pass" };
  }
  const normalized = matchLocaleSegment(segment);
  if (normalized) {
    return { kind: "redirect", status: 308, pathname: `/${normalized}${rest}` };
  }
  const locale = isLocale(cookieLocale)
    ? cookieLocale
    : negotiateLocale(acceptLanguage);
  return {
    kind: "redirect",
    status: 307,
    pathname: localizedPath(locale, pathname),
  };
}
