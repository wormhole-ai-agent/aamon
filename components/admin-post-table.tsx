import {
  formatUpdatedAt,
  PostActions,
  PostStatusBadge,
} from "@/components/post-actions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { PostSummary } from "@/lib/posts";

export function AdminPostTable({ posts }: { posts: Array<PostSummary> }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>標題</TableHead>
          <TableHead>狀態</TableHead>
          <TableHead>更新時間</TableHead>
          <TableHead>
            <span className="sr-only">操作</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id}>
            <TableCell>
              <div className="min-w-48 whitespace-normal">{post.title}</div>
            </TableCell>
            <TableCell>
              <PostStatusBadge status={post.status} />
            </TableCell>
            <TableCell>{formatUpdatedAt(post.updatedAt)}</TableCell>
            <TableCell>
              <div className="flex justify-end gap-2">
                <PostActions post={post} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
