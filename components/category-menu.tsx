"use client";

import { FolderIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { ResponsiveMenu } from "@/components/responsive-menu";

const ALL = "all";
const CATEGORY_PATH = /^\/[^/]+\/categories\/([^/]+)/;

export function CategoryMenu({
  label,
  options,
  hrefs,
}: {
  label: string;
  options: Array<{ value: string; label: string }>;
  hrefs: Record<string, string>;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const active = CATEGORY_PATH.exec(pathname)?.[1] ?? ALL;
  return (
    <ResponsiveMenu
      icon={<FolderIcon />}
      label={label}
      value={options.some((o) => o.value === active) ? active : ALL}
      options={options}
      onValueChange={(next) => router.push(hrefs[next] ?? hrefs[ALL] ?? "/")}
    />
  );
}
