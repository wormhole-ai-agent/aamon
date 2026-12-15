import { PostEditor } from "@/components/post-editor";

export default function NewPostPage() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">新增文章</h1>
      <PostEditor />
    </section>
  );
}
