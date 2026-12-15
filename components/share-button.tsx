"use client";

import { Share2Icon } from "lucide-react";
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

const triggerContent = (
  <>
    <Share2Icon />
    分享
  </>
);

function DesktopShare(props: ShareButtonProps) {
  const { targets, copyLink, nativeShare } = useShareActions(props);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" size="sm" />}>
        {triggerContent}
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

function MobileShare(props: ShareButtonProps) {
  const { targets, copyLink, nativeShare } = useShareActions(props);
  const row = <Button variant="outline" size="lg" />;
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" size="sm" />}>
        {triggerContent}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>分享</DrawerTitle>
        </DrawerHeader>
        <nav className="flex flex-col gap-2 p-4">
          <DrawerClose render={row} onClick={copyLink}>
            複製連結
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
            更多⋯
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
