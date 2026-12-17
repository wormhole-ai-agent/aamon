import {
  PostActions,
  PostLocales,
  PostStatusBadge,
  UpdatedAt,
} from "@/components/post-actions";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PostSummary } from "@/lib/posts";

export function AdminPostList({ posts }: { posts: Array<PostSummary> }) {
  return (
    <ul className="flex flex-col gap-3">
      {posts.map((post) => (
        <li key={post.id}>
          <Card>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
              <CardDescription>
                <span className="flex flex-col items-start gap-2">
                  <span className="flex flex-wrap items-center gap-2">
                    <PostStatusBadge status={post.status} />
                    <PostLocales availableLocales={post.availableLocales} />
                    {post.category && <span>{post.category.name}</span>}
                  </span>
                  <UpdatedAt date={post.updatedAt} />
                </span>
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <div className="flex flex-wrap gap-2">
                <PostActions post={post} />
              </div>
            </CardFooter>
          </Card>
        </li>
      ))}
    </ul>
  );
}
