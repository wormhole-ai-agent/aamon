import type { Metadata } from "next";
import Link from "next/link";
import { PreferenceMenus } from "@/components/preference-menus";

export const metadata: Metadata = {
  title: "管理後台",
  robots: { index: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-8">
      <nav className="flex items-center gap-4 border-b pb-4">
        <Link
          href="/admin"
          className="font-semibold pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
        >
          管理後台
        </Link>
        <Link
          href="/"
          className="text-muted-foreground text-sm pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
        >
          查看網站
        </Link>
        <div className="ml-auto">
          <PreferenceMenus />
        </div>
      </nav>
      {children}
    </div>
  );
}
