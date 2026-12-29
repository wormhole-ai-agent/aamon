import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { DirectionalTransition } from "@/components/directional-transition";
import { LoginForm } from "@/components/login-form";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import { safeRedirect } from "@/lib/safe-redirect";
import { getViewer } from "@/lib/session";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ callbackURL?: string | Array<string> }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocaleParam(params);
  return { title: getDictionary(locale).auth.login, robots: { index: false } };
}

export default async function LoginPage({ params, searchParams }: Props) {
  const [locale, { callbackURL }] = await Promise.all([
    resolveLocaleParam(params),
    searchParams,
  ]);
  const target = safeRedirect(callbackURL, localizedPath(locale));
  if (await getViewer()) {
    redirect(target);
  }
  const { auth } = getDictionary(locale);
  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-sm flex-col gap-6 px-6 py-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">{auth.loginTitle}</h1>
          <p className="text-muted-foreground">{auth.loginDescription}</p>
        </header>
        <LoginForm callbackURL={target} />
      </main>
    </DirectionalTransition>
  );
}
