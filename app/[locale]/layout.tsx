import type { Metadata } from "next";
import {
  DocumentShell,
  documentMetadata,
  documentViewport,
} from "@/components/document-shell";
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
      <SiteHeader locale={locale} />
      {children}
    </DocumentShell>
  );
}
