"use client";

import "@/app/globals.css";
import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <main className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-6 py-12">
          <h1 className="text-3xl font-semibold">Something went wrong</h1>
          <Button onClick={reset}>Retry</Button>
        </main>
      </body>
    </html>
  );
}
