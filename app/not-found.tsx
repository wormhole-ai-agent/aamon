import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "找不到頁面",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-6 py-12">
      <h1 className="text-3xl font-semibold">找不到這個頁面</h1>
      <p className="text-muted-foreground">
        網址可能打錯了，或這篇文章已經下架。
      </p>
      <Button render={<Link href="/" />} nativeButton={false}>
        回到首頁
      </Button>
    </main>
  );
}
