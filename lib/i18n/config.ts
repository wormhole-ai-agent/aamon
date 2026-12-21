export const LOCALES = ["zh-TW", "zh", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const FALLBACK_LOCALE: Locale = "en";

export const SOURCE_LOCALE: Locale = "zh-TW";

export const LOCALE_COOKIE = "locale";

export const LOCALE_META: Record<
  Locale,
  { label: string; htmlLang: string; intl: string; openGraph: string }
> = {
  "zh-TW": {
    label: "繁體中文",
    htmlLang: "zh-TW",
    intl: "zh-TW",
    openGraph: "zh_TW",
  },
  zh: {
    label: "简体中文",
    htmlLang: "zh-Hans",
    intl: "zh-CN",
    openGraph: "zh_CN",
  },
  en: { label: "English", htmlLang: "en", intl: "en-US", openGraph: "en_US" },
};

const TRADITIONAL_CHINESE = /^zh-(hant|tw|hk|mo)\b/;

export function isLocale(value: unknown): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

export function matchLocaleSegment(segment: string): Locale | null {
  const lower = segment.toLowerCase();
  return LOCALES.find((locale) => locale.toLowerCase() === lower) ?? null;
}

export function localeFromLanguageTag(tag: string): Locale | null {
  const lower = tag.trim().toLowerCase();
  if (lower === "zh" || lower.startsWith("zh-")) {
    return TRADITIONAL_CHINESE.test(lower) ? "zh-TW" : "zh";
  }
  if (lower === "en" || lower.startsWith("en-")) {
    return "en";
  }
  return null;
}

export function negotiateLocale(acceptLanguage: string | null): Locale {
  const ranked = (acceptLanguage ?? "")
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.split(";");
      const quality = params
        .map((param) => /^\s*q=([\d.]+)\s*$/.exec(param)?.[1])
        .find((value) => value !== undefined);
      return {
        tag,
        quality:
          quality === undefined
            ? 1
            : Math.min(1, Math.max(0, Number(quality) || 0)),
        index,
      };
    })
    .filter((entry) => entry.quality > 0)
    .toSorted((a, b) => b.quality - a.quality || a.index - b.index);
  for (const { tag } of ranked) {
    const locale = localeFromLanguageTag(tag);
    if (locale) {
      return locale;
    }
  }
  return FALLBACK_LOCALE;
}
