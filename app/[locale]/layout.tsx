import type { Metadata } from "next";
import { Suspense } from "react";
import {
  DocumentShell,
  documentMetadata,
  documentViewport,
} from "@/components/document-shell";
import { SiteHeaderSkeleton } from "@/components/page-skeletons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import type { LocaleParams } from "@/lib/i18n/request";

export const viewport = documentViewport;

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  return documentMetadata(await resolveLocaleParam(params));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleParams & { children: React.ReactNode }) {
  const locale = await resolveLocaleParam(params);
  return (
    <DocumentShell locale={locale}>
      <a
        href="#content"
        className="focus:bg-background focus:text-primary sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2"
      >
        {getDictionary(locale).preferences.skipToContent}
      </a>
      <Suspense fallback={<SiteHeaderSkeleton />}>
        <SiteHeader locale={locale} />
      </Suspense>
      <div id="content" tabIndex={-1} className="outline-none">
        {children}
      </div>
      <SiteFooter locale={locale} />
    </DocumentShell>
  );
}
