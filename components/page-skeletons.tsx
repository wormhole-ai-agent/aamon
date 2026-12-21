import { DirectionalTransition } from "@/components/directional-transition";
import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "cn";

function Bar({ className }: { className: string }) {
  return (
    <div className={cn("grid", className)}>
      <Skeleton />
    </div>
  );
}

const MAIN = "mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12";

function Lines({ count, last = "w-2/3" }: { count: number; last?: string }) {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: count }, (_, i) => (
        <Bar
          key={i}
          className={i === count - 1 ? `h-4 ${last}` : "h-4 w-full"}
        />
      ))}
    </div>
  );
}

function Heading({ description = false }: { description?: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      <Bar className="h-9 w-2/3" />
      {description && <Bar className="h-5 w-1/2" />}
    </div>
  );
}

export function SiteHeaderSkeleton() {
  return (
    <header className="mx-auto box-content flex h-11 max-w-2xl items-center justify-between px-6 pt-6">
      <Bar className="h-11 w-36" />
      <Bar className="h-10 w-32" />
    </header>
  );
}

function PostCardSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Bar className="h-6 w-4/5" />
        <div className="pt-1">
          <Lines count={2} />
        </div>
        <div className="flex items-center justify-between pt-2">
          <Bar className="h-5 w-20" />
          <Bar className="h-4 w-16" />
        </div>
      </CardHeader>
    </Card>
  );
}

function Shell({
  className = MAIN,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <DirectionalTransition>
      <main aria-busy="true" className={className}>
        {children}
      </main>
    </DirectionalTransition>
  );
}

export function PostListSkeleton({ header = false }: { header?: boolean }) {
  return (
    <Shell>
      {header && <Heading description />}
      {Array.from({ length: 3 }, (_, i) => (
        <PostCardSkeleton key={i} />
      ))}
    </Shell>
  );
}

export function PostSkeleton() {
  return (
    <Shell>
      <Bar className="h-5 w-16" />
      <div className="flex flex-col gap-3">
        <Bar className="h-5 w-20" />
        <Heading />
        <Bar className="h-4 w-48" />
      </div>
      <Lines count={5} />
      <Lines count={4} />
      <Lines count={5} last="w-1/2" />
    </Shell>
  );
}

export function ProseSkeleton() {
  return (
    <Shell>
      <Heading description />
      {Array.from({ length: 3 }, (_, i) => (
        <section key={i} className="flex flex-col gap-3">
          <Bar className="h-6 w-1/3" />
          <Lines count={3} />
        </section>
      ))}
    </Shell>
  );
}

const ADMIN = "flex flex-col gap-4";

export function AdminListSkeleton() {
  return (
    <section aria-busy="true" className={ADMIN}>
      <div className="flex items-center justify-between">
        <Bar className="h-8 w-32" />
        <Bar className="h-9 w-24" />
      </div>
      <div className="hidden flex-col gap-2 md:flex">
        {Array.from({ length: 6 }, (_, i) => (
          <Bar key={i} className="h-12 w-full" />
        ))}
      </div>
      <div className="flex flex-col gap-3 md:hidden">
        {Array.from({ length: 3 }, (_, i) => (
          <Bar key={i} className="h-32 w-full" />
        ))}
      </div>
    </section>
  );
}

export function AdminFormSkeleton() {
  return (
    <section aria-busy="true" className={ADMIN}>
      <Bar className="h-8 w-32" />
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="flex flex-col gap-2">
          <Bar className="h-4 w-20" />
          <Bar className="h-9 w-full" />
        </div>
      ))}
      <Bar className="h-64 w-full" />
    </section>
  );
}
