import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import {
  DirectionalTransition,
  PostTitleTransition,
} from "@/components/directional-transition";
import { JsonLd } from "@/components/json-ld";
import { MarkdownContent } from "@/components/markdown-content";
import { ShareButton } from "@/components/share-button";
import { getDb } from "@/db";
import { getPublishedBySlug } from "@/lib/posts";
import { AUTHOR_NAME, OPEN_GRAPH, SITE_URL } from "@/lib/site";
import { blogPostingGraph } from "@/lib/structured-data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

const getPost = cache((slug: string) => getPublishedBySlug(getDb(), slug));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) {
    return {};
  }
  const url = `/posts/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      ...OPEN_GRAPH,
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [AUTHOR_NAME],
      title: post.title,
      description: post.excerpt,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) {
    notFound();
  }

  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <Link
          href="/"
          transitionTypes={["nav-back"]}
          className="text-muted-foreground self-start text-sm pointer-coarse:flex pointer-coarse:min-h-11 pointer-coarse:items-center"
        >
          ← 返回
        </Link>
        <header className="flex flex-col gap-2">
          <PostTitleTransition slug={post.slug}>
            <h1 className="text-3xl font-semibold">{post.title}</h1>
          </PostTitleTransition>
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground text-sm">
              {AUTHOR_NAME}
              {post.publishedAt && (
                <>
                  {" · "}
                  <time dateTime={post.publishedAt.toISOString()}>
                    {post.publishedAt.toLocaleDateString("zh-TW", {
                      timeZone: "Asia/Taipei",
                    })}
                  </time>
                </>
              )}
            </p>
            <ShareButton
              url={`${SITE_URL}/posts/${post.slug}`}
              title={post.title}
            />
          </div>
        </header>
        <MarkdownContent source={post.content} />
        <JsonLd data={blogPostingGraph(post)} />
      </main>
    </DirectionalTransition>
  );
}
