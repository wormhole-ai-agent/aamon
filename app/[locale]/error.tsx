"use client";

import { ErrorContent } from "@/components/error-content";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <ErrorContent reset={reset} />;
}
