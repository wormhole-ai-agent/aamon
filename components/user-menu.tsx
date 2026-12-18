"use client";

import { BookmarkIcon, LogInIcon, LogOutIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { LOCALE_OPTIONS, useLocaleSwitch } from "@/components/locale-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { authClient } from "@/lib/auth-client";
import { isLocale } from "@/lib/i18n/config";
import { localizedPath } from "@/lib/i18n/routing";
import type { Viewer } from "@/lib/session";

type UserMenuProps = {
  viewer: Pick<Viewer, "name" | "email" | "image"> | null;
};

function useAccountLinks() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  return {
    login: `${localizedPath(locale, "/login")}?callbackURL=${encodeURIComponent(pathname)}`,
    favorites: localizedPath(locale, "/favorites"),
    logout: async () => {
      await authClient.signOut();
      router.refresh();
    },
  };
}

function TriggerContent({ viewer }: UserMenuProps) {
  if (!viewer) {
    return <UserIcon className="size-5" />;
  }
  return (
    <Avatar>
      {viewer.image && <AvatarImage src={viewer.image} alt="" />}
      <AvatarFallback>{viewer.name.slice(0, 1).toUpperCase()}</AvatarFallback>
    </Avatar>
  );
}

function DesktopUserMenu({ viewer }: UserMenuProps) {
  const { auth } = useDictionary();
  const links = useAccountLinks();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-lg" aria-label={auth.account} />
        }
      >
        <TriggerContent viewer={viewer} />
      </DropdownMenuTrigger>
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

function MobileUserMenu({ viewer }: UserMenuProps) {
  const { auth, preferences } = useDictionary();
  const locale = useLocale();
  const links = useAccountLinks();
  const switchLocale = useLocaleSwitch();
  return (
    <Drawer>
      <DrawerTrigger
        render={
          <Button variant="ghost" size="icon-lg" aria-label={auth.account} />
        }
      >
        <TriggerContent viewer={viewer} />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{viewer ? viewer.name : auth.account}</DrawerTitle>
        </DrawerHeader>
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-2">
            <span className="text-muted-foreground text-sm">
              {preferences.language}
            </span>
            <div className="flex">
              <Tabs
                value={locale}
                onValueChange={(next) => {
                  if (isLocale(next)) {
                    switchLocale(next);
                  }
                }}
              >
                <TabsList>
                  {LOCALE_OPTIONS.map((option) => (
                    <TabsTrigger key={option.value} value={option.value}>
                      {option.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            </div>
          </div>
          {viewer ? (
            <>
              <DrawerClose
                render={
                  <Button
                    variant="outline"
                    size="lg"
                    nativeButton={false}
                    render={<Link href={links.favorites} />}
                  />
                }
              >
                <BookmarkIcon />
                {auth.favorites}
              </DrawerClose>
              <DrawerClose
                render={<Button variant="outline" size="lg" />}
                onClick={links.logout}
              >
                <LogOutIcon />
                {auth.logout}
              </DrawerClose>
            </>
          ) : (
            <DrawerClose
              render={
                <Button
                  variant="outline"
                  size="lg"
                  nativeButton={false}
                  render={<Link href={links.login} />}
                />
              }
            >
              <LogInIcon />
              {auth.login}
            </DrawerClose>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function UserMenu(props: UserMenuProps) {
  return (
    <>
      <span className="hidden md:contents">
        <DesktopUserMenu {...props} />
      </span>
      <span className="contents md:hidden">
        <MobileUserMenu {...props} />
      </span>
    </>
  );
}
