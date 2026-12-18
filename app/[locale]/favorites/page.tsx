import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DirectionalTransition } from "@/components/directional-transition";
import { PostCard } from "@/components/post-card";
import { getDb } from "@/db";
import { listFavoritePosts } from "@/lib/favorites";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import type { LocaleParams } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import { getViewer } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocaleParam(params);
  return {
    title: getDictionary(locale).favorite.title,
    robots: { index: false },
  };
}

export default async function FavoritesPage({ params }: LocaleParams) {
  const locale = await resolveLocaleParam(params);
  const viewer = await getViewer();
  if (!viewer) {
    redirect(
      `${localizedPath(locale, "/login")}?callbackURL=${encodeURIComponent(localizedPath(locale, "/favorites"))}`,
    );
  }
  const { favorite } = getDictionary(locale);
  const posts = await listFavoritePosts(getDb(), viewer.id, locale);
  const favorites = {
    signedIn: true,
    ids: new Set(posts.map((post) => post.id)),
  };
  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <h1 className="text-3xl font-semibold">{favorite.title}</h1>
        {posts.length === 0 && (
          <p className="text-muted-foreground">{favorite.empty}</p>
        )}
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            locale={locale}
            favorites={favorites}
          />
        ))}
      </main>
    </DirectionalTransition>
  );
}
