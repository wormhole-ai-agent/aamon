"use client";

import { Share2Icon } from "lucide-react";
import { useDictionary } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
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
}

function useShareActions({ url, title }: ShareButtonProps) {
  return {
    targets: shareTargets(url, title),
    copyLink: () => navigator.clipboard.writeText(url),
    nativeShare: async () => {
      if (typeof navigator.share === "function") {
        await navigator.share({ url, title }).catch(() => undefined);
      }
    },
  };
}

function TriggerContent() {
  return (
    <>
      <Share2Icon />
      {useDictionary().share.label}
    </>
  );
}

function DesktopShare(props: ShareButtonProps) {
  const { targets, copyLink, nativeShare } = useShareActions(props);
  const labels = useDictionary().share;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        <TriggerContent />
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
        <DropdownMenuItem onClick={nativeShare}>
          {labels.more}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileShare(props: ShareButtonProps) {
  const { targets, copyLink, nativeShare } = useShareActions(props);
  const labels = useDictionary().share;
  const row = <Button variant="outline" size="lg" />;
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" size="sm" />}>
        <TriggerContent />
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
          <DrawerClose render={row} onClick={nativeShare}>
            {labels.more}
          </DrawerClose>
        </nav>
      </DrawerContent>
    </Drawer>
  );
}

export function ShareButton(props: ShareButtonProps) {
  return (
    <>
      <span className="hidden md:contents">
        <DesktopShare {...props} />
      </span>
      <span className="contents md:hidden">
        <MobileShare {...props} />
      </span>
    </>
  );
}
