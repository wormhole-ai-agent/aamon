import type { Metadata } from "next";
import { DirectionalTransition } from "@/components/directional-transition";
import { LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import type { LocaleParams } from "@/lib/i18n/request";
import { aboutAlternates } from "@/lib/i18n/seo";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await resolveLocaleParam(params);
  return {
    title: getDictionary(locale).about.title,
    alternates: aboutAlternates(locale),
  };
}

export default async function AboutPage({ params }: LocaleParams) {
  const { about } = getDictionary(await resolveLocaleParam(params));
  return (
    <DirectionalTransition>
      <main className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-12">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">{about.heading}</h1>
          <p className="text-muted-foreground">{about.intro}</p>
        </header>
        {about.sections.map((section) => (
          <section key={section.heading} className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </main>
    </DirectionalTransition>
  );
}
