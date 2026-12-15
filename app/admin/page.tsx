import Link from "next/link";
import { AdminPostList } from "@/components/admin-post-list";
import { AdminPostTable } from "@/components/admin-post-table";
import { Button } from "@/components/ui/button";
import { getDb } from "@/db";
import { listAll } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const posts = await listAll(getDb());

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">文章</h1>
        <Button render={<Link href="/admin/posts/new" />} nativeButton={false}>
          新增文章
        </Button>
      </div>
      {posts.length === 0 ? (
        <p className="text-muted-foreground">
          還沒有文章，按「新增文章」開始寫第一篇。
        </p>
      ) : (
        <>
          <div className="hidden md:block">
            <AdminPostTable posts={posts} />
          </div>
          <div className="md:hidden">
            <AdminPostList posts={posts} />
          </div>
        </>
      )}
    </section>
  );
}
