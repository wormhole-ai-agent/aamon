import { notFound } from "next/navigation";
import { CategoryEditor } from "@/components/category-editor";
import { getDb } from "@/db";
import { getCategoryById } from "@/lib/categories";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";
import { parseId } from "@/lib/post-input";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const categoryId = parseId(id);
  const [category, locale] = await Promise.all([
    categoryId === null ? null : getCategoryById(getDb(), categoryId),
    getRequestLocale(),
  ]);
  if (!category) {
    notFound();
  }
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">
        {getDictionary(locale).admin.categories.editCategory}
      </h1>
      <CategoryEditor category={category} />
    </section>
  );
}
