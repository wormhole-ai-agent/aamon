import Image from "next/image";
import Link from "next/link";
import logo from "@/components/logo.png";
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
        className="inline-flex min-h-6 items-center gap-2 font-semibold pointer-coarse:min-h-11"
      >
        <Image
          src={logo}
          alt=""
          width={28}
          height={28}
          className="rounded-full"
          priority
          unoptimized
        />
        {SITE_NAME}
      </Link>
      <PreferenceMenus />
    </header>
  );
}
