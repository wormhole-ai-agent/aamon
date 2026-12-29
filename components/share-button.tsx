"use client";

import { useState } from "react";
import { CheckIcon, Share2Icon } from "lucide-react";
import { useDictionary } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { ResponsiveSplit } from "@/components/responsive-split";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ShareButtonProps = { url: string; title: string };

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

function useShareActions({ url, title }: ShareButtonProps) {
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

function TriggerContent({ copied }: { copied: boolean }) {
  return (
    <>
      {copied ? (
        <CheckIcon className="animate-in fade-in-0 duration-150" />
      ) : (
        <Share2Icon />
      )}
      {useDictionary().share.label}
    </>
  );
}

function CopiedStatus({ copied }: { copied: boolean }) {
  const { share } = useDictionary();
  return (
    <span role="status" className="sr-only">
      {copied ? share.copied : null}
    </span>
  );
}

function DesktopShare(props: ShareButtonProps) {
  const { targets, copied, canShare, copyLink, nativeShare } =
    useShareActions(props);
  const labels = useDictionary().share;
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
          <TriggerContent copied={copied} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={copyLink}>
            {labels.copyLink}
          </DropdownMenuItem>
          {targets.map((target) => (
            <DropdownMenuItem
              key={target.label}
              render={<a href={target.href} target="_blank" rel="noreferrer" />}
            >
              {target.label}
            </DropdownMenuItem>
          ))}
          {canShare && (
            <DropdownMenuItem onClick={nativeShare}>
              {labels.more}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <CopiedStatus copied={copied} />
    </>
  );
}

function MobileShare(props: ShareButtonProps) {
  const { targets, copied, canShare, copyLink, nativeShare } =
    useShareActions(props);
  const labels = useDictionary().share;
  const row = <Button variant="outline" size="lg" />;
  return (
    <>
      <Drawer>
        <DrawerTrigger render={<Button variant="outline" size="sm" />}>
          <TriggerContent copied={copied} />
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{labels.label}</DrawerTitle>
          </DrawerHeader>
          <nav className="flex flex-col gap-2 p-4">
            <DrawerClose render={row} onClick={copyLink}>
              {labels.copyLink}
            </DrawerClose>
            {targets.map((target) => (
              <DrawerClose
                key={target.label}
                nativeButton={false}
                render={
                  <Button
                    variant="outline"
                    size="lg"
                    nativeButton={false}
                    render={
                      <a href={target.href} target="_blank" rel="noreferrer" />
                    }
                  />
                }
              >
                {target.label}
              </DrawerClose>
            ))}
            {canShare && (
              <DrawerClose render={row} onClick={nativeShare}>
                {labels.more}
              </DrawerClose>
            )}
          </nav>
        </DrawerContent>
      </Drawer>
      <CopiedStatus copied={copied} />
    </>
  );
}

export function ShareButton(props: ShareButtonProps) {
  return (
    <ResponsiveSplit
      desktop={<DesktopShare {...props} />}
      mobile={<MobileShare {...props} />}
    />
  );
}
