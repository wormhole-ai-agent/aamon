"use client";

import Link from "next/link";
import { removeCategory } from "@/app/admin/actions";
import { DeleteButton } from "@/components/delete-button";
import { useDictionary } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";

export function CategoryActions({ id, name }: { id: number; name: string }) {
  const { admin } = useDictionary();
  return (
    <>
      <Button
        variant="outline"
        size="sm"
        render={<Link href={`/admin/categories/${id}`} />}
        nativeButton={false}
      >
        {admin.edit}
      </Button>
      <DeleteButton
        id={id}
        title={name}
        action={removeCategory}
        labels={{
          title: admin.categories.delete.title,
          description: admin.categories.delete.description,
          confirm: admin.categories.delete.confirm,
        }}
      />
    </>
  );
}
