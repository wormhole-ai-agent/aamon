"use client";

import type { WithTriggerRef } from "@/components/deferred-popup";
import { CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import type { MenuPopupProps } from "@/components/responsive-menu";

export default function MobileMenu({
  label,
  options,
  value,
  onValueChange,
  trigger,
  triggerRef,
}: WithTriggerRef<MenuPopupProps>) {
  return (
    <Drawer>
      <DrawerTrigger ref={triggerRef} render={trigger} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{label}</DrawerTitle>
        </DrawerHeader>
        <div
          role="radiogroup"
          aria-label={label}
          className="flex flex-col gap-2 p-4"
        >
          {options.map((option) => {
            const selected = option.value === value;
            return (
              <DrawerClose
                key={option.value}
                role="radio"
                aria-checked={selected}
                render={
                  <Button
                    variant={selected ? "secondary" : "outline"}
                    size="lg"
                  />
                }
                onClick={() => onValueChange(option.value)}
              >
                {option.label}
                <CheckIcon
                  className={selected ? "ml-auto" : "invisible ml-auto"}
                />
              </DrawerClose>
            );
          })}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
