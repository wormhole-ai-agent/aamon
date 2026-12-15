"use client";

import { useDictionary } from "@/components/i18n-provider";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  const { error } = useDictionary();
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-6 py-12">
      <title>{error.title}</title>
      <h1 className="text-3xl font-semibold">{error.heading}</h1>
      <p className="text-muted-foreground">{error.body}</p>
      <Button onClick={reset}>{error.retry}</Button>
    </main>
  );
}
