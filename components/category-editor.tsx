"use client";

import { useAdminDictionary } from "@/components/admin-dictionary";
import { useActionState } from "react";
import { saveCategory } from "@/app/admin/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Category } from "@/lib/categories";
import { LOCALE_META, LOCALES } from "@/lib/i18n/config";

function FieldError({ id, message }: { id?: string; message: string }) {
  return (
    <p id={id} role="alert" className="text-destructive text-sm">
      {message}
    </p>
  );
}

export function CategoryEditor({ category }: { category?: Category }) {
  const [state, action, saving] = useActionState(saveCategory, null);
  const { form } = useAdminDictionary().admin.categories;
  const { errors } = useAdminDictionary().admin;

  return (
    <form action={action} className="flex flex-col gap-4">
      {category && <input type="hidden" name="id" value={category.id} />}
      <div className="flex flex-col gap-2">
        <Label htmlFor="slug">{form.slug}</Label>
        <Input
          id="slug"
          name="slug"
          defaultValue={state?.values.slug ?? category?.slug}
          placeholder="cybersecurity"
          aria-invalid={state?.field === "slug"}
          aria-describedby={state?.field === "slug" ? "slug-error" : undefined}
        />
        {state?.field === "slug" && (
          <FieldError id="slug-error" message={errors[state.error]} />
        )}
      </div>
      {LOCALES.map((locale) => (
        <div key={locale} className="flex flex-col gap-2">
          <Label htmlFor={`name.${locale}`}>
            {form.name} · {LOCALE_META[locale].label}
          </Label>
          <Input
            id={`name.${locale}`}
            name={`name.${locale}`}
            defaultValue={
              state?.values.names[locale] ?? category?.names[locale]
            }
            aria-invalid={state?.field === "names"}
            aria-describedby={
              state?.field === "names" ? "names-error" : undefined
            }
          />
        </div>
      ))}
      {state?.field === "names" && (
        <FieldError id="names-error" message={errors[state.error]} />
      )}
      <div className="flex flex-col gap-2">
        <Label htmlFor="sortOrder">{form.order}</Label>
        <Input
          id="sortOrder"
          name="sortOrder"
          type="number"
          min={0}
          defaultValue={state?.values.sortOrder ?? category?.sortOrder ?? 0}
        />
      </div>
      {state?.field === "form" && <FieldError message={errors[state.error]} />}
      <div>
        <Button type="submit" disabled={saving}>
          {form.save}
        </Button>
      </div>
    </form>
  );
}
