"use client";

import { DeferredPopup } from "@/components/deferred-popup";
import { useDictionary } from "@/components/i18n-provider";
import { ResponsiveSplit } from "@/components/responsive-split";
import { shareTrigger } from "@/components/share-actions";
import type { ShareButtonProps } from "@/components/share-actions";

const loadDesktop = () => import("@/components/share-desktop");
const loadMobile = () => import("@/components/share-mobile");

export function ShareButton(props: ShareButtonProps) {
  const trigger = shareTrigger(useDictionary().share.label);
  return (
    <ResponsiveSplit
      desktop={
        <DeferredPopup
          kind="menu"
          trigger={trigger}
          load={loadDesktop}
          popup={props}
        />
      }
      mobile={
        <DeferredPopup
          kind="dialog"
          trigger={trigger}
          load={loadMobile}
          popup={props}
        />
      }
    />
  );
}
