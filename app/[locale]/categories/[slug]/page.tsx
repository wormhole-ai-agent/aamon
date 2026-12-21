import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { DirectionalTransition } from "@/components/directional-transition";
import { PostCard } from "@/components/post-card";
import { getDb } from "@/db";
import { categoryName, getCategoryBySlug } from "@/lib/categories";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import { categoryAlternates } from "@/lib/i18n/seo";
import { listPublished } from "@/lib/posts";
import { openGraphBase, siteTitle } from "@/lib/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ locale: string; slug: string }> };

const getCategory = cache((slug: string) => getCategoryBySlug(getDb(), slug));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([
    resolveLocaleParam(params),
    params,
  ]);
  const category = await getCategory(slug);
  if (!category) {
    return {};
  }
  const name = categoryName(category, locale);
  const description = getDictionary(locale).category.description(name);
  const alternates = categoryAlternates(locale, slug);
  return {
    title: name,
    description,
    alternates,
    openGraph: {
      ...openGraphBase(locale),
      type: "website",
      url: alternates.canonical,
      title: `${name} | ${siteTitle(locale)}`,
      description,
      images: [`${localizedPath(locale)}/opengraph-image`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} | ${siteTitle(locale)}`,
      description,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const [locale, { slug }] = await Promise.all([
    resolveLocaleParam(params),
    params,
  ]);
  const dictionary = getDictionary(locale);
  const category = await getCategory(slug);
  if (!category) {
    notFound();
  }
  const posts = await listPublished(getDb(), locale, slug);
  if (posts.length === 0) {
    notFound();
  }

  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">
            {categoryName(category, locale)}
          </h1>
          <p className="text-muted-foreground">
            {dictionary.category.description(categoryName(category, locale))}
          </p>
        </header>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} locale={locale} />
        ))}
      </main>
    </DirectionalTransition>
  );
}
