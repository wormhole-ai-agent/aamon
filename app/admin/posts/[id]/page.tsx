import { notFound } from "next/navigation";
import { PostEditor } from "@/components/post-editor";
import { getDb } from "@/db";
import { parseId } from "@/lib/post-input";
import { getById } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const postId = parseId(id);
  const post = postId === null ? null : await getById(getDb(), postId);
  if (!post) {
    notFound();
  }

  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">編輯文章</h1>
      <PostEditor post={post} />
    </section>
  );
}
