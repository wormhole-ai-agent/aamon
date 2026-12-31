"use client";

import type { WithTriggerRef } from "@/components/deferred-popup";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { MenuPopupProps } from "@/components/responsive-menu";

export default function DesktopMenu({
  options,
  value,
  onValueChange,
  trigger,
  triggerRef,
}: WithTriggerRef<MenuPopupProps>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger ref={triggerRef} render={trigger} />
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next: string) => onValueChange(next)}
        >
          {options.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              closeOnClick
            >
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
