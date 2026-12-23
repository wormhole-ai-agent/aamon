import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/routing";
import { ABOUT_PATH } from "@/lib/i18n/seo";

export function SiteFooter({ locale }: { locale: Locale }) {
  return (
    <footer className="mx-auto flex max-w-2xl px-6 pb-6">
      <Link
        href={localizedPath(locale, ABOUT_PATH)}
        className="text-muted-foreground inline-flex min-h-6 items-center text-sm pointer-coarse:min-h-11"
      >
        {getDictionary(locale).about.title}
      </Link>
    </footer>
  );
}
