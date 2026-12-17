import Link from "next/link";
import { PostTitleTransition } from "@/components/directional-transition";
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

export function PostCard({
  post,
  locale,
}: {
  post: PostSummary;
  locale: Locale;
}) {
  return (
    <Link
      href={localizedPath(locale, postPath(post.slug))}
      lang={
        post.isFallback ? LOCALE_META[post.contentLocale].htmlLang : undefined
      }
      transitionTypes={["nav-forward"]}
    >
      <Card interactive>
        <CardHeader>
          <PostTitleTransition slug={post.slug}>
            <CardTitle large>{post.title}</CardTitle>
          </PostTitleTransition>
          {post.excerpt && (
            <CardDescription clamp>
              {post.excerpt}
            </CardDescription>
          )}
          <div className="flex items-center justify-between gap-2 pt-1">
            {post.category ? (
              <Badge variant="secondary">{post.category.name}</Badge>
            ) : (
              <span />
            )}
            {post.publishedAt && (
              <time
                dateTime={post.publishedAt.toISOString()}
                className="text-muted-foreground text-xs"
              >
                {post.publishedAt.toLocaleDateString(LOCALE_META[locale].intl, {
                  timeZone: "Asia/Taipei",
                })}
              </time>
            )}
          </div>
        </CardHeader>
      </Card>
    </Link>
  );
}
