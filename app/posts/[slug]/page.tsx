import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/markdown-content";
import { ShareButton } from "@/components/share-button";
import { getDb } from "@/db";
import { getPublishedBySlug } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBySlug(getDb(), slug);
  if (!post) {
    return {};
  }
  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url,
    },
    twitter: { card: "summary", title: post.title, description: post.excerpt },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedBySlug(getDb(), slug);
  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
      <Link href="/" className="text-muted-foreground text-sm">
        ← 返回
      </Link>
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold">{post.title}</h1>
        <div className="flex items-center justify-between">
          <time className="text-muted-foreground text-sm">
            {post.publishedAt?.toLocaleDateString("zh-TW", {
              timeZone: "Asia/Taipei",
            })}
          </time>
          <ShareButton
            url={`${SITE_URL}/posts/${post.slug}`}
            title={post.title}
          />
        </div>
      </header>
      <MarkdownContent source={post.content} />
    </main>
  );
}
