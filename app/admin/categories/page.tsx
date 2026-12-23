import Link from "next/link";
import { CategoryActions } from "@/components/category-actions";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getDb } from "@/db";
import { categoryName, listCategories } from "@/lib/categories";
import { LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  await requireAdmin();
  const [locale, categories] = await Promise.all([
    getRequestLocale(),
    listCategories(getDb()),
  ]);
  const { categories: labels } = getDictionary(locale).admin;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{labels.title}</h1>
        <Button
          render={<Link href="/admin/categories/new" />}
          nativeButton={false}
        >
          {labels.newCategory}
        </Button>
      </div>
      {categories.length === 0 ? (
        <p className="text-muted-foreground">{labels.empty}</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{labels.columns.names}</TableHead>
              <TableHead>{labels.columns.slug}</TableHead>
              <TableHead>{labels.columns.posts}</TableHead>
              <TableHead>{labels.columns.order}</TableHead>
              <TableHead>
                <span className="sr-only">
                  {getDictionary(locale).admin.columns.actions}
                </span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>
                  <div className="flex min-w-48 flex-col whitespace-normal">
                    {LOCALES.map((value) => category.names[value]).join(" / ")}
                  </div>
                </TableCell>
                <TableCell>{category.slug}</TableCell>
                <TableCell>{category.postCount}</TableCell>
                <TableCell>{category.sortOrder}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
                    <CategoryActions
                      id={category.id}
                      name={categoryName(category, locale)}
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  );
}
