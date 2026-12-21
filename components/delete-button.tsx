"use client";

import { useAdminDictionary } from "@/components/admin-dictionary";
import { useRef } from "react";
import { useFormStatus } from "react-dom";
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
import { ResponsiveSplit } from "@/components/responsive-split";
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

type DeleteLabels = {
  title: string;
  description: string;
  confirm: string;
};

type DeleteButtonProps = {
  id: number;
  title: string;
  action: (formData: FormData) => Promise<void>;
  labels: DeleteLabels;
};

function DeleteForm({
  id,
  action,
  children,
}: Pick<DeleteButtonProps, "id" | "action"> & {
  children: React.ReactNode;
}) {
  return (
    <form action={action} className="contents">
      <input type="hidden" name="id" value={id} />
      {children}
    </form>
  );
}

function DesktopConfirm({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <AlertDialogAction type="submit" variant="destructive" disabled={pending}>
      {children}
    </AlertDialogAction>
  );
}

function MobileConfirm({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="destructive" size="lg" disabled={pending}>
      {children}
    </Button>
  );
}

function DesktopDelete({ id, title, action, labels }: DeleteButtonProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const common = useAdminDictionary().admin.delete;
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" size="sm" />}>
        {common.trigger}
      </AlertDialogTrigger>
      <AlertDialogContent initialFocus={cancelRef}>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {labels.title.replace("{title}", () => title)}
          </AlertDialogTitle>
          <AlertDialogDescription>{labels.description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel ref={cancelRef}>{common.cancel}</AlertDialogCancel>
          <DeleteForm id={id} action={action}>
            <DesktopConfirm>{labels.confirm}</DesktopConfirm>
          </DeleteForm>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function MobileDelete({ id, title, action, labels }: DeleteButtonProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  const common = useAdminDictionary().admin.delete;
  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="destructive" size="sm" />}>
        {common.trigger}
      </DrawerTrigger>
      <DrawerContent initialFocus={cancelRef}>
        <DrawerHeader>
          <DrawerTitle>
            {labels.title.replace("{title}", () => title)}
          </DrawerTitle>
          <DrawerDescription>{labels.description}</DrawerDescription>
        </DrawerHeader>
        <div className="h-4" />
        <DrawerFooter>
          <DeleteForm id={id} action={action}>
            <MobileConfirm>{labels.confirm}</MobileConfirm>
          </DeleteForm>
          <DrawerClose
            ref={cancelRef}
            render={<Button variant="outline" size="lg" />}
          >
            {common.cancel}
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function DeleteButton(props: DeleteButtonProps) {
  return (
    <ResponsiveSplit
      desktop={<DesktopDelete {...props} />}
      mobile={<MobileDelete {...props} />}
    />
  );
}
