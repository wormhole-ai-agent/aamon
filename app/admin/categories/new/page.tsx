import { CategoryEditor } from "@/components/category-editor";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export default async function NewCategoryPage() {
  await requireAdmin();
  const { admin } = getDictionary(await getRequestLocale());
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">{admin.categories.newCategory}</h1>
      <CategoryEditor />
    </section>
  );
}
