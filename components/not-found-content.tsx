"use client";

import Link from "next/link";
import { useDictionary, useLocale } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";
import { localizedPath } from "@/lib/i18n/routing";

export function NotFoundContent() {
  const locale = useLocale();
  const { notFound } = useDictionary();
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-6 py-12">
      <title>{notFound.title}</title>
      <h1 className="text-3xl font-semibold">{notFound.heading}</h1>
      <p className="text-muted-foreground">{notFound.body}</p>
      <Button
        render={<Link href={localizedPath(locale)} />}
        nativeButton={false}
      >
        {notFound.home}
      </Button>
    </main>
  );
}
