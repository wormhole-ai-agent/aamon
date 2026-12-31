"use client";

import type { WithTriggerRef } from "@/components/deferred-popup";
import { useDictionary } from "@/components/i18n-provider";
import {
  CopiedStatus,
  shareTrigger,
  useShareActions,
} from "@/components/share-actions";
import type { ShareButtonProps } from "@/components/share-actions";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

export default function MobileShare({
  triggerRef,
  ...props
}: WithTriggerRef<ShareButtonProps>) {
  const { targets, copied, canShare, copyLink, nativeShare } =
    useShareActions(props);
  const labels = useDictionary().share;
  const row = <Button variant="outline" size="lg" />;
  return (
    <>
      <Drawer>
        <DrawerTrigger
          ref={triggerRef}

          render={shareTrigger(labels.label, copied)}
        />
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
