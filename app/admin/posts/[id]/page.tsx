import { notFound } from "next/navigation";
import { PostEditor } from "@/components/post-editor";
import { getDb } from "@/db";
import { categoryOptions, listCategories } from "@/lib/categories";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";
import { parseId } from "@/lib/post-input";
import { getById } from "@/lib/posts";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const postId = parseId(id);
  const [post, locale, categories] = await Promise.all([
    postId === null ? null : getById(getDb(), postId),
    getRequestLocale(),
    listCategories(getDb()),
  ]);
  if (!post) {
    notFound();
  }

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">
        {getDictionary(locale).admin.editPost}
      </h1>
      <PostEditor
        post={post}
        categories={categoryOptions(categories, locale)}
      />
    </section>
  );
}
