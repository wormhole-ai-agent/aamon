import Link from "next/link";
import { PostTitleTransition } from "@/components/directional-transition";
import { FavoriteButton } from "@/components/favorite-button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LOCALE_META } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import { postPath } from "@/lib/i18n/seo";
import type { PostSummary } from "@/lib/posts";
import type { FavoriteState } from "@/lib/session";

export function PostCard({
  post,
  locale,
  favorites,
}: {
  post: PostSummary;
  locale: Locale;
  favorites: FavoriteState;
}) {
  return (
    <div className="relative">
      <Card interactive>
        <CardHeader>
          <PostTitleTransition slug={post.slug}>
            <CardTitle large>
              <Link
                href={localizedPath(locale, postPath(post.slug))}
                lang={
                  post.isFallback
                    ? LOCALE_META[post.contentLocale].htmlLang
                    : undefined
                }
                transitionTypes={["nav-forward"]}
                className="after:absolute after:inset-0"
              >
                {post.title}
              </Link>
            </CardTitle>
          </PostTitleTransition>
          {post.excerpt && (
            <CardDescription clamp>{post.excerpt}</CardDescription>
          )}
          <div className="flex items-center justify-between gap-2 pt-1">
            {post.category ? (
              <Badge variant="secondary">{post.category.name}</Badge>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-1">
              {post.publishedAt && (
                <time
                  dateTime={post.publishedAt.toISOString()}
                  className="text-muted-foreground text-xs"
                >
                  {post.publishedAt.toLocaleDateString(
                    LOCALE_META[locale].intl,
                    {
                      timeZone: "Asia/Taipei",
                    },
                  )}
                </time>
              )}
              <span className="relative z-10">
                <FavoriteButton
                  postId={post.id}
                  initial={favorites.ids.has(post.id)}
                  signedIn={favorites.signedIn}
                />
              </span>
            </div>
          </div>
        </CardHeader>
      </Card>
    </div>
  );
}
