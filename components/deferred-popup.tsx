"use client";

import { cloneElement, useCallback, useState, useTransition } from "react";
import type {
  ComponentProps,
  ComponentType,
  ReactElement,
  RefCallback,
} from "react";
import type { Button } from "@/components/ui/button";

const WARM_UP_MS = 2000;

export type PopupTrigger = ReactElement<ComponentProps<typeof Button>>;

export type WithTriggerRef<P> = P & { triggerRef: RefCallback<HTMLElement> };

type Loaded<P> = {
  Popup: ComponentType<WithTriggerRef<P>>;
  triggerRef: RefCallback<HTMLElement>;
};

function clickOnMount(detail: number): RefCallback<HTMLElement> {
  let clicked = false;
  return (node) => {
    if (node && !clicked) {
      clicked = true;
      queueMicrotask(() =>
        node.dispatchEvent(new MouseEvent("click", { bubbles: true, detail })),
      );
    }
  };
}

export function DeferredPopup<P extends object>({
  kind,
  trigger,
  load,
  popup,
}: {
  kind: "menu" | "dialog";
  trigger: PopupTrigger;
  load: () => Promise<{ default: ComponentType<WithTriggerRef<P>> }>;
  popup: P;
}) {
  const [loaded, setLoaded] = useState<Loaded<P> | null>(null);
  const [loading, startTransition] = useTransition();
  const preload = useCallback(() => void load().catch(() => undefined), [load]);
  const warmUp = useCallback(
    (node: HTMLElement | null) => {
      if (node && node.offsetParent !== null) {
        setTimeout(preload, WARM_UP_MS);
      }
    },
    [preload],
  );
  const placeholder = cloneElement(trigger, {
    ref: warmUp,
    "aria-haspopup": kind,
    "aria-expanded": false,
    "aria-busy": loading,
    onPointerEnter: preload,
    onFocus: preload,
    onClick: ({ detail }) =>
      startTransition(async () => {
        try {
          const { default: Popup } = await load();
          setLoaded({ Popup, triggerRef: clickOnMount(detail) });
        } catch {
          return;
        }
      }),
  });
  return loaded ? (
    <loaded.Popup {...popup} triggerRef={loaded.triggerRef} />
  ) : (
    placeholder
  );
}
