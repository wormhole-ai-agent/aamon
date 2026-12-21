"use client";

import { BookmarkIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { useFavorites } from "@/lib/favorites-store";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/api-client";
import { localizedPath } from "@/lib/i18n/routing";

export function FavoriteButton({ postId }: { postId: number }) {
  const { favorite } = useDictionary();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const favorites = useFavorites();
  const saved = favorites.has(postId);
  const [optimistic, setOptimistic] = useOptimistic(saved);
  const [, startTransition] = useTransition();
  const label = optimistic ? favorite.remove : favorite.add;

  function toggle() {
    if (!favorites.signedIn) {
      router.push(
        `${localizedPath(locale, "/login")}?callbackURL=${encodeURIComponent(pathname)}`,
      );
      return;
    }
    const next = !saved;
    startTransition(async () => {
      setOptimistic(next);
      const param = { postId: String(postId) };
      try {
        const response = next
          ? await apiClient.api.favorites[":postId"].$put({ param })
          : await apiClient.api.favorites[":postId"].$delete({ param });
        if (response.ok) {
          favorites.set(postId, next);
          if (!next && pathname === localizedPath(locale, "/favorites")) {
            router.refresh();
          }
        }
      } catch {
        return;
      }
    });
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      aria-pressed={optimistic}
      disabled={!favorites.ready}
      onClick={toggle}
    >
      <BookmarkIcon className={optimistic ? "fill-current" : undefined} />
    </Button>
  );
}
