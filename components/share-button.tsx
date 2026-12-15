"use client";

import { Share2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ShareButtonProps = { url: string; title: string };

export function ShareButton({ url, title }: ShareButtonProps) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const targets = [
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: "LINE",
      href: `https://social-plugins.line.me/lineit/share?url=${encodedUrl}`,
    },
  ];

  async function nativeShare() {
    if (typeof navigator.share === "function") {
      await navigator.share({ url, title }).catch(() => undefined);
      return true;
    }
    return false;
  }

  async function copyLink() {
    await navigator.clipboard.writeText(url);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        <Share2Icon />
        分享
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={copyLink}>複製連結</DropdownMenuItem>
        {targets.map((target) => (
          <DropdownMenuItem
            key={target.label}
            render={<a href={target.href} target="_blank" rel="noreferrer" />}
          >
            {target.label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem onClick={nativeShare}>更多⋯</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
