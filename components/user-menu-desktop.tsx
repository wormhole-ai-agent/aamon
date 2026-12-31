"use client";

import type { WithTriggerRef } from "@/components/deferred-popup";
import { BookmarkIcon, LogInIcon, LogOutIcon } from "lucide-react";
import Link from "next/link";
import { useDictionary } from "@/components/i18n-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { UserMenuPopupProps } from "@/components/user-menu";

export default function DesktopUserMenu({
  viewer,
  links,
  trigger,
  triggerRef,
}: WithTriggerRef<UserMenuPopupProps>) {
  const { auth } = useDictionary();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger ref={triggerRef} render={trigger} />
      <DropdownMenuContent align="end">
        {viewer ? (
          <>
            <DropdownMenuGroup>
              <DropdownMenuLabel>
                {viewer.name}
                <span className="text-muted-foreground block text-xs font-normal">
                  {viewer.email}
                </span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem render={<Link href={links.favorites} />}>
              <BookmarkIcon />
              {auth.favorites}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={links.logout}>
              <LogOutIcon />
              {auth.logout}
            </DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem render={<Link href={links.login} />}>
            <LogInIcon />
            {auth.login}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
