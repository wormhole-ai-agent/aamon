"use client";

import { useAdminDictionary } from "@/components/admin-dictionary";
import Link from "next/link";
import { removePost } from "@/app/admin/actions";
import { DeleteButton } from "@/components/delete-button";
import { useLocale } from "@/components/i18n-provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LOCALE_META } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import type { PostSummary } from "@/lib/posts";

export function PostStatusBadge({ status }: Pick<PostSummary, "status">) {
  const labels = useAdminDictionary().admin.status;
  return (
    <Badge variant={status === "published" ? "default" : "secondary"}>
      {labels[status]}
    </Badge>
  );
}

export function PostLocales({
  availableLocales,
}: Pick<PostSummary, "availableLocales">) {
  return (
    <span className="flex flex-wrap gap-1">
      {availableLocales.map((locale) => (
        <Badge key={locale} variant="outline">
          {LOCALE_META[locale].label}
        </Badge>
      ))}
    </span>
  );
}

export function UpdatedAt({ date }: { date: Date }) {
  const locale = useLocale();
  return (
    <time dateTime={date.toISOString()}>
      {date.toLocaleString(LOCALE_META[locale].intl, {
        timeZone: "Asia/Taipei",
      })}
    </time>
  );
}

export function PostActions({ post }: { post: PostSummary }) {
  const locale = useLocale();
  const { admin } = useAdminDictionary();
  return (
    <>
      {post.status === "published" && (
        <Button
          variant="outline"
          size="sm"
          render={<Link href={localizedPath(locale, `/posts/${post.slug}`)} />}
          nativeButton={false}
        >
          {admin.view}
        </Button>
      )}
      <Button
        variant="outline"
        size="sm"
        render={<Link href={`/admin/posts/${post.id}`} />}
        nativeButton={false}
      >
        {admin.edit}
      </Button>
      <DeleteButton
        id={post.id}
        title={post.title}
        action={removePost}
        labels={admin.delete}
      />
    </>
  );
}
