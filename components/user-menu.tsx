"use client";

import { useState } from "react";
import { UserIcon } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { DeferredPopup } from "@/components/deferred-popup";
import type { PopupTrigger } from "@/components/deferred-popup";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ResponsiveSplit } from "@/components/responsive-split";
import { authClient } from "@/lib/auth-client";
import { localizedPath } from "@/lib/i18n/routing";

type UserMenuProps = {
  viewer: { name: string; email: string; image?: string | null } | null;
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

export type UserMenuPopupProps = UserMenuProps & {
  links: ReturnType<typeof useAccountLinks>;
  trigger: PopupTrigger;
};

function ViewerAvatar({
  viewer,
}: {
  viewer: NonNullable<UserMenuProps["viewer"]>;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <Avatar>
      <AvatarFallback>{viewer.name.slice(0, 1).toUpperCase()}</AvatarFallback>
      {viewer.image && !failed && (
        <Image
          src={viewer.image}
          alt=""
          fill
          sizes="40px"
          className="rounded-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </Avatar>
  );
}

function TriggerContent({ viewer }: UserMenuProps) {
  if (!viewer) {
    return <UserIcon className="size-6" />;
  }
  return <ViewerAvatar viewer={viewer} />;
}

const loadDesktop = () => import("@/components/user-menu-desktop");
const loadMobile = () => import("@/components/user-menu-mobile");

export function UserMenu() {
  const { data } = authClient.useSession();
  const viewer = data?.user ?? null;
  const links = useAccountLinks();
  const trigger = (
    <Button
      variant="ghost"
      size="icon-lg"
      aria-label={useDictionary().auth.account}
    >
      <TriggerContent viewer={viewer} />
    </Button>
  );
  const popup = { viewer, links, trigger };
  return (
    <ResponsiveSplit
      desktop={
        <DeferredPopup
          kind="menu"
          trigger={trigger}
          load={loadDesktop}
          popup={popup}
        />
      }
      mobile={
        <DeferredPopup
          kind="dialog"
          trigger={trigger}
          load={loadMobile}
          popup={popup}
        />
      }
    />
  );
}
