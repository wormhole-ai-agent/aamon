import { PostEditor } from "@/components/post-editor";
import { getDb } from "@/db";
import { categoryOptions, listCategories } from "@/lib/categories";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export default async function NewPostPage() {
  await requireAdmin();
  const locale = await getRequestLocale();
  const { admin } = getDictionary(locale);
  const categories = categoryOptions(await listCategories(getDb()), locale);
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">{admin.newPost}</h1>
      <PostEditor categories={categories} />
    </section>
  );
}
