"use client";

import type { WithTriggerRef } from "@/components/deferred-popup";
import { useDictionary } from "@/components/i18n-provider";
import {
  CopiedStatus,
  shareTrigger,
  useShareActions,
} from "@/components/share-actions";
import type { ShareButtonProps } from "@/components/share-actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function DesktopShare({
  triggerRef,
  ...props
}: WithTriggerRef<ShareButtonProps>) {
  const { targets, copied, canShare, copyLink, nativeShare } =
    useShareActions(props);
  const labels = useDictionary().share;
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          ref={triggerRef}
          render={shareTrigger(labels.label, copied)}
        />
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
          {canShare && (
            <DropdownMenuItem onClick={nativeShare}>
              {labels.more}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <CopiedStatus copied={copied} />
    </>
  );
}
