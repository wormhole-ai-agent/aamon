"use client";

import { useState } from "react";
import { CheckIcon, Share2Icon } from "lucide-react";
import { useDictionary } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";

export type ShareButtonProps = { url: string; title: string };

function shareTargets(url: string, title: string) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return [
    {
      label: "X",
      href: `https://x.com/intent/post?url=${encodedUrl}&text=${encodedTitle}`,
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
}

const COPIED_MS = 2000;

export function useShareActions({ url, title }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  return {
    copied,
    canShare: typeof navigator !== "undefined" && "share" in navigator,
    targets: shareTargets(url, title),
    copyLink: async () => {
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        return;
      }
      setCopied(true);
      setTimeout(() => setCopied(false), COPIED_MS);
    },
    nativeShare: () => navigator.share({ url, title }).catch(() => undefined),
  };
}

export function shareTrigger(label: string, copied = false) {
  return (
    <Button variant="outline" size="sm">
      {copied ? (
        <CheckIcon className="animate-in fade-in-0 duration-150" />
      ) : (
        <Share2Icon />
      )}
      {label}
    </Button>
  );
}

export function CopiedStatus({ copied }: { copied: boolean }) {
  const { share } = useDictionary();
  return (
    <span role="status" className="sr-only">
      {copied ? share.copied : null}
    </span>
  );
}
