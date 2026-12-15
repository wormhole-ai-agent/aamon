import Link from "next/link";
import { DeletePostButton } from "@/components/delete-post-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { PostSummary } from "@/lib/posts";

export function PostStatusBadge({ status }: Pick<PostSummary, "status">) {
  const published = status === "published";
  return (
    <Badge variant={published ? "default" : "secondary"}>
      {published ? "已發佈" : "草稿"}
    </Badge>
  );
}

export function formatUpdatedAt(date: Date): string {
  return date.toLocaleString("zh-TW", { timeZone: "Asia/Taipei" });
}

export function PostActions({ post }: { post: PostSummary }) {
  return (
    <>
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
    </>
  );
}
