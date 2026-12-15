import Link from "next/link";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDb } from "@/db";
import { listPublished } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await listPublished(getDb());

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">Aamon</h1>
      {posts.length === 0 && (
        <p className="text-muted-foreground">還沒有文章。</p>
      )}
      {posts.map((post) => (
        <Link key={post.id} href={`/posts/${post.slug}`}>
          <Card>
            <CardHeader>
              <CardTitle>{post.title}</CardTitle>
              <CardDescription>
                {post.publishedAt?.toLocaleDateString("zh-TW", {
                  timeZone: "Asia/Taipei",
                })}
                {post.excerpt && ` · ${post.excerpt}`}
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </main>
  );
}
