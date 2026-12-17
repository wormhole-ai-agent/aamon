import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import { I18nProvider } from "@/components/i18n-provider";
import { LOCALE_META } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestTheme } from "@/lib/request-theme";
import { openGraphBase, SITE_NAME, SITE_URL } from "@/lib/site";
import { themeClassName } from "@/lib/theme";
import "@/app/globals.css";

const fontSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  preload: false,
});

export const documentViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
  colorScheme: "light dark",
};

export function documentMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    description: getDictionary(locale).site.description,
    openGraph: { ...openGraphBase(locale), type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

function clientMessages(locale: Locale) {
  const { share, preferences, notFound, error } = getDictionary(locale);
  return { share, preferences, notFound, error };
}

export async function DocumentShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const theme = await getRequestTheme();
  return (
    <html lang={LOCALE_META[locale].htmlLang} className={themeClassName(theme)}>
      <body className={`${fontSans.variable} ${fontMono.variable} antialiased`}>
        <link rel="describedby" type="text/markdown" href="/llms.txt" />
        <I18nProvider locale={locale} messages={clientMessages(locale)}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
