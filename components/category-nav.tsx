import Link from "next/link";
import { Button } from "@/components/ui/button";
import { categoryName } from "@/lib/categories";
import type { Category } from "@/lib/categories";
import type { Locale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import { categoryPath } from "@/lib/i18n/seo";

export function CategoryNav({
  categories,
  locale,
  allLabel,
  activeSlug,
}: {
  categories: Array<Category>;
  locale: Locale;
  allLabel: string;
  activeSlug?: string;
}) {
  if (categories.length === 0) {
    return null;
  }
  const items = [
    {
      key: "all",
      href: localizedPath(locale),
      label: allLabel,
      active: !activeSlug,
    },
    ...categories.map((category) => ({
      key: category.slug,
      href: localizedPath(locale, categoryPath(category.slug)),
      label: categoryName(category, locale),
      active: category.slug === activeSlug,
    })),
  ];
  return (
    <nav className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Button
          key={item.key}
          size="sm"
          variant={item.active ? "default" : "outline"}
          render={<Link href={item.href} />}
          nativeButton={false}
          aria-current={item.active ? "page" : undefined}
        >
          {item.label}
        </Button>
      ))}
    </nav>
  );
}
