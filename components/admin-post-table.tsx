import {
  PostActions,
  PostLocales,
  PostStatusBadge,
  UpdatedAt,
} from "@/components/post-actions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { PostSummary } from "@/lib/posts";

export function AdminPostTable({
  posts,
  columns,
}: {
  posts: Array<PostSummary>;
  columns: Dictionary["admin"]["columns"];
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{columns.title}</TableHead>
          <TableHead>{columns.category}</TableHead>
          <TableHead>{columns.status}</TableHead>
          <TableHead>{columns.updatedAt}</TableHead>
          <TableHead>
            <span className="sr-only">{columns.actions}</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id}>
            <TableCell>
              <div className="flex min-w-48 flex-col gap-1 whitespace-normal">
                {post.title}
                <PostLocales availableLocales={post.availableLocales} />
              </div>
            </TableCell>
            <TableCell>{post.category?.name}</TableCell>
            <TableCell>
              <PostStatusBadge status={post.status} />
            </TableCell>
            <TableCell>
              <UpdatedAt date={post.updatedAt} />
            </TableCell>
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
