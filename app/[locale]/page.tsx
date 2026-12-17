import type { Metadata } from "next";
import { CategoryNav } from "@/components/category-nav";
import { DirectionalTransition } from "@/components/directional-transition";
import { PostCard } from "@/components/post-card";
import { JsonLd } from "@/components/json-ld";
import { getDb } from "@/db";
import { listPublishedCategories } from "@/lib/categories";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import type { LocaleParams } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import { homeAlternates } from "@/lib/i18n/seo";
import { listPublished } from "@/lib/posts";
import { openGraphBase, SITE_NAME, siteTitle } from "@/lib/site";
import { websiteGraph } from "@/lib/structured-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocaleParam(params);
  const url = localizedPath(locale);
  const title = siteTitle(locale);
  return {
    title: { absolute: title },
    alternates: homeAlternates(locale),
    openGraph: { ...openGraphBase(locale), type: "website", url, title },
    twitter: { card: "summary_large_image", title },
  };
}

export default async function Home({ params }: LocaleParams) {
  const locale = await resolveLocaleParam(params);
  const dictionary = getDictionary(locale);
  const [posts, categories] = await Promise.all([
    listPublished(getDb(), locale),
    listPublishedCategories(getDb()),
  ]);

  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">{SITE_NAME}</h1>
          <p className="text-muted-foreground">{dictionary.site.description}</p>
        </header>
        {posts.length === 0 && (
          <p className="text-muted-foreground">{dictionary.home.empty}</p>
        )}
        <CategoryNav
          categories={categories}
          locale={locale}
          allLabel={dictionary.home.all}
        />
        {posts.map((post) => (
          <PostCard key={post.id} post={post} locale={locale} />
        ))}
        <JsonLd data={websiteGraph(locale)} />
      </main>
    </DirectionalTransition>
  );
}
