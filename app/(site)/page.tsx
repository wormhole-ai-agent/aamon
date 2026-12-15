import type { Metadata } from "next";
import Link from "next/link";
import {
  DirectionalTransition,
  PostTitleTransition,
} from "@/components/directional-transition";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { JsonLd } from "@/components/json-ld";
import { getDb } from "@/db";
import { listPublished } from "@/lib/posts";
import { OPEN_GRAPH } from "@/lib/site";
import { websiteGraph } from "@/lib/structured-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...OPEN_GRAPH, type: "website", url: "/" },
};

export default async function Home() {
  const posts = await listPublished(getDb());

  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <h1 className="text-3xl font-semibold">Aamon</h1>
        {posts.length === 0 && (
          <p className="text-muted-foreground">還沒有文章。</p>
        )}
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.slug}`}
            transitionTypes={["nav-forward"]}
          >
            <Card>
              <CardHeader>
                <PostTitleTransition slug={post.slug}>
                  <CardTitle>{post.title}</CardTitle>
                </PostTitleTransition>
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
        <JsonLd data={websiteGraph()} />
      </main>
    </DirectionalTransition>
  );
}
