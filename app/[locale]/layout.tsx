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
      <Suspense fallback={<SiteHeaderSkeleton />}>
        <SiteHeader locale={locale} />
      </Suspense>
      {children}
      <SiteFooter locale={locale} />
    </DocumentShell>
  );
}
