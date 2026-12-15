import type { Locale } from "../config";
import { en } from "./en";
import { zh } from "./zh";
import { zhTW } from "./zh-TW";
import type { Dictionary } from "./zh-TW";

export type { Dictionary };

export type ErrorCode = keyof Dictionary["admin"]["errors"];

const dictionaries: Record<Locale, Dictionary> = { "zh-TW": zhTW, zh, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
