import Link from "next/link";
import { PreferenceMenus } from "@/components/preference-menus";
import type { Locale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import { SITE_NAME } from "@/lib/site";

export function SiteHeader({ locale }: { locale: Locale }) {
  return (
    <header className="mx-auto flex max-w-2xl items-center justify-between px-6 pt-4">
      <Link
        href={localizedPath(locale)}
        transitionTypes={["nav-back"]}
        className="font-semibold pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
      >
        {SITE_NAME}
      </Link>
      <PreferenceMenus />
    </header>
  );
}
