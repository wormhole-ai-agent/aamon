import type { Metadata } from "next";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata: Metadata = {
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundContent />;
}
