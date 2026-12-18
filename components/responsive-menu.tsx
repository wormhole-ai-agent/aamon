"use client";

import { CheckIcon, ChevronDownIcon } from "lucide-react";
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
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type MenuOption<T extends string> = {
  value: T;
  label: string;
  icon?: React.ReactNode;
};

type ResponsiveMenuProps<T extends string> = {
  icon?: React.ReactNode;
  label: string;
  options: ReadonlyArray<MenuOption<T>>;
  value: T;
  onValueChange: (value: T) => void;
};

function triggerButton(label: string, icon: React.ReactNode) {
  return icon ? (
    <Button variant="ghost" size="icon-lg" aria-label={label} />
  ) : (
    <Button variant="ghost" size="lg" aria-label={label} />
  );
}

function TriggerContent<T extends string>({
  icon,
  options,
  value,
}: Pick<ResponsiveMenuProps<T>, "icon" | "options" | "value">) {
  if (icon) {
    return <span className="contents [&_svg]:size-6!">{icon}</span>;
  }
  return (
    <>
      <span className="text-base">
        {options.find((option) => option.value === value)?.label}
      </span>
      <ChevronDownIcon className="size-5" />
    </>
  );
}

function DesktopMenu<T extends string>({
  icon,
  label,
  options,
  value,
  onValueChange,
}: ResponsiveMenuProps<T>) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={triggerButton(label, icon)}>
        <TriggerContent icon={icon} options={options} value={value} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next: T) => onValueChange(next)}
        >
          {options.map((option) => (
            <DropdownMenuRadioItem
              key={option.value}
              value={option.value}
              closeOnClick
            >
              {option.icon}
              {option.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function MobileMenu<T extends string>({
  icon,
  label,
  options,
  value,
  onValueChange,
}: ResponsiveMenuProps<T>) {
  return (
    <Drawer>
      <DrawerTrigger render={triggerButton(label, icon)}>
        <TriggerContent icon={icon} options={options} value={value} />
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{label}</DrawerTitle>
        </DrawerHeader>
        <div role="radiogroup" className="flex flex-col gap-2 p-4">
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
                {option.icon}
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

export function ResponsiveMenu<T extends string>(
  props: ResponsiveMenuProps<T>,
) {
  return (
    <>
      <span className="hidden md:contents">
        <DesktopMenu {...props} />
      </span>
      <span className="contents md:hidden">
        <MobileMenu {...props} />
      </span>
    </>
  );
}
