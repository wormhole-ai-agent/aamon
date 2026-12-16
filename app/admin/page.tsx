import Link from "next/link";
import { AdminPostList } from "@/components/admin-post-list";
import { AdminPostTable } from "@/components/admin-post-table";
import { Button } from "@/components/ui/button";
import { getDb } from "@/db";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getRequestLocale } from "@/lib/i18n/request";
import { listAll } from "@/lib/posts";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireAdmin();
  const [posts, locale] = await Promise.all([
    listAll(getDb()),
    getRequestLocale(),
  ]);
  const { admin } = getDictionary(locale);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{admin.posts}</h1>
        <Button render={<Link href="/admin/posts/new" />} nativeButton={false}>
          {admin.newPost}
        </Button>
      </div>
      {posts.length === 0 ? (
        <p className="text-muted-foreground">{admin.empty}</p>
      ) : (
        <>
          <div className="hidden md:block">
            <AdminPostTable posts={posts} columns={admin.columns} />
          </div>
          <div className="md:hidden">
            <AdminPostList posts={posts} />
          </div>
        </>
      )}
    </section>
  );
}
