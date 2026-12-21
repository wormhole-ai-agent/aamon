import type { Metadata } from "next";
import Link from "next/link";
import { AdminMessagesProvider } from "@/components/admin-dictionary";
import {
  DocumentShell,
  documentMetadata,
  documentViewport,
} from "@/components/document-shell";
import { PreferenceMenus } from "@/components/preference-menus";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";

export const viewport = documentViewport;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    ...documentMetadata(locale),
    title: getDictionary(locale).admin.title,
    robots: { index: false },
  };
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getRequestLocale();
  const { admin } = getDictionary(locale);
  return (
    <DocumentShell locale={locale}>
      <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-8">
        <nav className="flex items-center gap-4 border-b pb-4">
          <Link
            href="/admin"
            className="inline-flex min-h-6 items-center font-semibold pointer-coarse:min-h-11"
          >
            {admin.title}
          </Link>
          <Link
            href="/admin/categories"
            className="text-muted-foreground inline-flex min-h-6 items-center text-sm pointer-coarse:min-h-11"
          >
            {admin.categories.title}
          </Link>
          <Link
            href={localizedPath(locale)}
            className="text-muted-foreground inline-flex min-h-6 items-center text-sm pointer-coarse:min-h-11"
          >
            {admin.viewSite}
          </Link>
          <div className="ml-auto">
            <PreferenceMenus />
          </div>
        </nav>
        <AdminMessagesProvider messages={{ admin }}>
          {children}
        </AdminMessagesProvider>
      </div>
    </DocumentShell>
  );
}
