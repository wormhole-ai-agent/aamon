"use client";

import { ChevronDownIcon } from "lucide-react";
import { DeferredPopup } from "@/components/deferred-popup";
import type { PopupTrigger } from "@/components/deferred-popup";
import { Button } from "@/components/ui/button";
import { ResponsiveSplit } from "@/components/responsive-split";

type ResponsiveMenuProps = {
  icon?: React.ReactNode;
  label: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  value: string;
  onValueChange: (value: string) => void;
};

export type MenuPopupProps = Omit<ResponsiveMenuProps, "icon"> & {
  trigger: PopupTrigger;
};

const loadDesktop = () => import("@/components/responsive-menu-desktop");
const loadMobile = () => import("@/components/responsive-menu-mobile");

export function ResponsiveMenu({ icon, ...menu }: ResponsiveMenuProps) {
  const selected = menu.options.find(
    (option) => option.value === menu.value,
  )?.label;
  const trigger = icon ? (
    <Button variant="ghost" size="icon-lg" aria-label={menu.label}>
      <span className="contents [&_svg]:size-6!">{icon}</span>
    </Button>
  ) : (
    <Button variant="ghost" size="lg" aria-label={`${menu.label}: ${selected}`}>
      <span className="text-base">{selected}</span>
      <ChevronDownIcon className="size-5" />
    </Button>
  );
  const popup = { ...menu, trigger };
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
