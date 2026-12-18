"use client";

import { createContext, use } from "react";
import { FALLBACK_LOCALE } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export type ClientMessages = Pick<
  Dictionary,
  "share" | "preferences" | "notFound" | "error" | "auth" | "favorite"
>;

const LocaleContext = createContext<Locale>(FALLBACK_LOCALE);
const MessagesContext = createContext<ClientMessages | null>(null);

export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: ClientMessages;
  children: React.ReactNode;
}) {
  return (
    <LocaleContext value={locale}>
      <MessagesContext value={messages}>{children}</MessagesContext>
    </LocaleContext>
  );
}

export function useLocale(): Locale {
  return use(LocaleContext);
}

export function useDictionary(): ClientMessages {
  const messages = use(MessagesContext);
  if (!messages) {
    throw new Error("useDictionary requires I18nProvider");
  }
  return messages;
}
