import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Noto_Sans_TC } from "next/font/google";
import { I18nProvider } from "@/components/i18n-provider";
import { LOCALE_META } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { openGraphBase, SITE_NAME, SITE_URL } from "@/lib/site";
import "@/app/globals.css";

const fontJetbrains = JetBrains_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const fontNotoTc = Noto_Sans_TC({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-noto-tc",
  preload: false,
});

export const documentViewport: Viewport = {
  themeColor: "#080b08",
  colorScheme: "dark",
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
  const { share, preferences, notFound, error, auth, favorite } =
    getDictionary(locale);
  return { share, preferences, notFound, error, auth, favorite };
}

export function DocumentShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={LOCALE_META[locale].htmlLang}
      className={`${fontJetbrains.variable} ${fontNotoTc.variable}`}
    >
      <head>
        <link rel="describedby" type="text/markdown" href="/llms.txt" />
      </head>
      <body className="antialiased">
        <I18nProvider locale={locale} messages={clientMessages(locale)}>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
