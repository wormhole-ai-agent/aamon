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
import { FavoriteButton } from "@/components/favorite-button";
import { ShareButton } from "@/components/share-button";
import { Badge } from "@/components/ui/badge";
import { getDb } from "@/db";
import { getPublishedBySlug } from "@/lib/posts";
import { LOCALE_META } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import type { Locale } from "@/lib/i18n/config";
import { categoryPath, postAlternates, postPath } from "@/lib/i18n/seo";
import { getFavoriteState } from "@/lib/session";
import { AUTHOR_NAME, openGraphBase, SITE_URL } from "@/lib/site";
import { blogPostingGraph } from "@/lib/structured-data";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ locale: string; slug: string }> };

const getPost = cache((slug: string, locale: Locale) =>
  getPublishedBySlug(getDb(), slug, locale),
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([
    resolveLocaleParam(params),
    params,
  ]);
  const post = await getPost(slug, locale);
  if (!post) {
    return {};
  }
  const alternates = postAlternates(post);
  return {
    title: post.title,
    description: post.excerpt,
    alternates,
    openGraph: {
      ...openGraphBase(locale),
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      modifiedTime: post.updatedAt.toISOString(),
      authors: [AUTHOR_NAME],
      title: post.title,
      description: post.excerpt,
      url: alternates.canonical,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const [locale, { slug }] = await Promise.all([
    resolveLocaleParam(params),
    params,
  ]);
  const dictionary = getDictionary(locale);
  const post = await getPost(slug, locale);
  if (!post) {
    notFound();
  }
  const favorites = await getFavoriteState();
  const contentLang = LOCALE_META[post.contentLocale].htmlLang;
  const formatDate = (date: Date) =>
    date.toLocaleDateString(LOCALE_META[locale].intl, {
      timeZone: "Asia/Taipei",
    });
  const showUpdated =
    post.publishedAt !== null &&
    formatDate(post.updatedAt) !== formatDate(post.publishedAt);

  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <Link
          href={localizedPath(locale)}
          transitionTypes={["nav-back"]}
          className="text-muted-foreground inline-flex min-h-6 items-center self-start text-sm pointer-coarse:min-h-11"
        >
          {dictionary.post.back}
        </Link>
        {post.isFallback && (
          <p
            role="note"
            className="bg-muted text-muted-foreground rounded-lg px-4 py-3 text-sm"
          >
            {dictionary.post.fallbackNotice(
              LOCALE_META[post.contentLocale].label,
            )}
          </p>
        )}
        <header className="flex flex-col gap-2">
          {post.category && (
            <Badge
              variant="secondary"
              render={
                <Link
                  href={localizedPath(locale, categoryPath(post.category.slug))}
                />
              }
            >
              {post.category.name}
            </Badge>
          )}
          <PostTitleTransition slug={post.slug}>
            <h1 lang={contentLang} className="text-3xl font-semibold">
              {post.title}
            </h1>
          </PostTitleTransition>
          <div className="flex items-center justify-between">
            <p className="text-muted-foreground text-sm">
              {AUTHOR_NAME}
              {post.publishedAt && (
                <>
                  {" · "}
                  <time dateTime={post.publishedAt.toISOString()}>
                    {formatDate(post.publishedAt)}
                  </time>
                  {showUpdated && (
                    <>
                      {" · "}
                      {dictionary.post.updated}{" "}
                      <time dateTime={post.updatedAt.toISOString()}>
                        {formatDate(post.updatedAt)}
                      </time>
                    </>
                  )}
                </>
              )}
            </p>
            <div className="flex items-center gap-1">
              <FavoriteButton
                postId={post.id}
                initial={favorites.ids.has(post.id)}
                signedIn={favorites.signedIn}
              />
              <ShareButton
                url={`${SITE_URL}${localizedPath(locale, postPath(post.slug))}`}
                title={post.title}
              />
            </div>
          </div>
        </header>
        <MarkdownContent source={post.content} lang={contentLang} />
        <JsonLd data={blogPostingGraph(post)} />
      </main>
    </DirectionalTransition>
  );
}
