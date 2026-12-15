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

const DESCRIPTION = "此操作無法復原。";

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
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
        刪除
      </AlertDialogTrigger>
      <AlertDialogContent initialFocus={cancelRef}>
        <AlertDialogHeader>
          <AlertDialogTitle>刪除「{title}」？</AlertDialogTitle>
          <AlertDialogDescription>{DESCRIPTION}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel ref={cancelRef}>取消</AlertDialogCancel>
          <DeleteForm id={id}>
            <AlertDialogAction type="submit" variant="destructive">
              刪除文章
            </AlertDialogAction>
          </DeleteForm>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function MobileDelete({ id, title }: DeletePostButtonProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="destructive" size="sm" />}>
        刪除
      </DrawerTrigger>
      <DrawerContent initialFocus={cancelRef}>
        <DrawerHeader>
          <DrawerTitle>刪除「{title}」？</DrawerTitle>
          <DrawerDescription>{DESCRIPTION}</DrawerDescription>
        </DrawerHeader>
        <div className="h-4" />
        <DrawerFooter>
          <DeleteForm id={id}>
            <Button type="submit" variant="destructive" size="lg">
              刪除文章
            </Button>
          </DeleteForm>
          <DrawerClose
            ref={cancelRef}
            render={<Button variant="outline" size="lg" />}
          >
            取消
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
