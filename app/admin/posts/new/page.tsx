import { PostEditor } from "@/components/post-editor";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";

export default async function NewPostPage() {
  const { admin } = getDictionary(await getRequestLocale());
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">{admin.newPost}</h1>
      <PostEditor />
    </section>
  );
}
