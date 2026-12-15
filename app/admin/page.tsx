import Link from "next/link";
import { DeletePostButton } from "@/components/delete-post-button";
import { Badge } from "@/components/ui/badge";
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
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>標題</TableHead>
            <TableHead>狀態</TableHead>
            <TableHead>更新時間</TableHead>
            <TableHead />
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((post) => (
            <TableRow key={post.id}>
              <TableCell>{post.title}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    post.status === "published" ? "default" : "secondary"
                  }
                >
                  {post.status === "published" ? "已發佈" : "草稿"}
                </Badge>
              </TableCell>
              <TableCell>
                {post.updatedAt.toLocaleString("zh-TW", {
                  timeZone: "Asia/Taipei",
                })}
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-2">
                  {post.status === "published" && (
                    <Button
                      variant="outline"
                      size="sm"
                      render={<Link href={`/posts/${post.slug}`} />}
                      nativeButton={false}
                    >
                      檢視
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    render={<Link href={`/admin/posts/${post.id}`} />}
                    nativeButton={false}
                  >
                    編輯
                  </Button>
                  <DeletePostButton id={post.id} title={post.title} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
