import Image from "next/image";
import Link from "next/link";
import logo from "@/components/logo.png";
import { CategoryMenu } from "@/components/category-menu";
import { PreferenceMenus } from "@/components/preference-menus";
import { UserMenu } from "@/components/user-menu";
import type { Locale } from "@/lib/i18n/config";
import { getDb } from "@/db";
import { categoryName, listPublishedCategories } from "@/lib/categories";
import { getViewer } from "@/lib/session";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localizedPath } from "@/lib/i18n/routing";
import { categoryPath } from "@/lib/i18n/seo";
import { SITE_NAME } from "@/lib/site";

export async function SiteHeader({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale);
  const [categories, viewer] = await Promise.all([
    listPublishedCategories(getDb()),
    getViewer(),
  ]);
  const entries = [
    { value: "all", label: home.all, href: localizedPath(locale) },
    ...categories.map((category) => ({
      value: category.slug,
      label: categoryName(category, locale),
      href: localizedPath(locale, categoryPath(category.slug)),
    })),
  ];
  return (
    <header className="mx-auto flex max-w-2xl items-center justify-between px-6 pt-6">
      <Link
        href={localizedPath(locale)}
        transitionTypes={["nav-back"]}
        className="inline-flex min-h-6 items-center gap-2.5 text-lg font-semibold pointer-coarse:min-h-11"
      >
        <Image src={logo} alt="" width={36} height={36} priority unoptimized />
        {SITE_NAME}
      </Link>
      <div className="flex items-center gap-1">
        {categories.length > 0 && (
          <CategoryMenu
            label={home.categories}
            options={entries.map(({ value, label }) => ({ value, label }))}
            hrefs={Object.fromEntries(entries.map((e) => [e.value, e.href]))}
          />
        )}
        <PreferenceMenus />
        <UserMenu viewer={viewer} />
      </div>
    </header>
  );
}
