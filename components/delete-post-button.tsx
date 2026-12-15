"use client";

import { useRef } from "react";
import { removePost } from "@/app/admin/actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useDictionary } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

type DeletePostButtonProps = { id: number; title: string };

function DeleteForm({
  id,
  children,
}: {
  id: number;
  children: React.ReactNode;
}) {
  return (
    <form action={removePost} className="contents">
      <input type="hidden" name="id" value={id} />
      {children}
    </form>
  );
}

function DesktopDelete({ id, title }: DeletePostButtonProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const labels = useDictionary().admin.delete;
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
        {labels.trigger}
      </AlertDialogTrigger>
      <AlertDialogContent initialFocus={cancelRef}>
        <AlertDialogHeader>
          <AlertDialogTitle>{labels.title(title)}</AlertDialogTitle>
          <AlertDialogDescription>{labels.description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel ref={cancelRef}>{labels.cancel}</AlertDialogCancel>
          <DeleteForm id={id}>
            <AlertDialogAction type="submit" variant="destructive">
              {labels.confirm}
            </AlertDialogAction>
          </DeleteForm>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function MobileDelete({ id, title }: DeletePostButtonProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const labels = useDictionary().admin.delete;
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="destructive" size="sm" />}>
        {labels.trigger}
      </DrawerTrigger>
      <DrawerContent initialFocus={cancelRef}>
        <DrawerHeader>
          <DrawerTitle>{labels.title(title)}</DrawerTitle>
          <DrawerDescription>{labels.description}</DrawerDescription>
        </DrawerHeader>
        <div className="h-4" />
        <DrawerFooter>
          <DeleteForm id={id}>
            <Button type="submit" variant="destructive" size="lg">
              {labels.confirm}
            </Button>
          </DeleteForm>
          <DrawerClose
            ref={cancelRef}
            render={<Button variant="outline" size="lg" />}
          >
            {labels.cancel}
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function DeletePostButton(props: DeletePostButtonProps) {
  return (
    <>
      <span className="hidden md:contents">
        <DesktopDelete {...props} />
      </span>
      <span className="contents md:hidden">
        <MobileDelete {...props} />
      </span>
    </>
  );
}
