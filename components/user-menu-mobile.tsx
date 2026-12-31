"use client";

import type { WithTriggerRef } from "@/components/deferred-popup";
import { BookmarkIcon, LogInIcon, LogOutIcon } from "lucide-react";
import Link from "next/link";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { LOCALE_OPTIONS, useLocaleSwitch } from "@/components/locale-menu";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { UserMenuPopupProps } from "@/components/user-menu";
import { isLocale } from "@/lib/i18n/config";

export default function MobileUserMenu({
  viewer,
  links,
  trigger,
  triggerRef,
}: WithTriggerRef<UserMenuPopupProps>) {
  const { auth, preferences } = useDictionary();
  const locale = useLocale();
  const switchLocale = useLocaleSwitch();
  return (
    <Drawer>
      <DrawerTrigger ref={triggerRef} render={trigger} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{viewer ? viewer.name : auth.account}</DrawerTitle>
        </DrawerHeader>
        <div className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-2">
            <span className="text-muted-foreground text-sm">
              {preferences.language}
            </span>
            <Tabs
              value={locale}
              onValueChange={(next) => {
                if (isLocale(next)) {
                  switchLocale(next);
                }
              }}
            >
              <TabsList fill>
                {LOCALE_OPTIONS.map((option) => (
                  <TabsTrigger key={option.value} value={option.value}>
                    {option.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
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
