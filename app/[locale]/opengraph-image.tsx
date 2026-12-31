import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import type { LocaleParams } from "@/lib/i18n/request";
import { cachedOgImage, renderOgImage, ogSize } from "@/lib/og-image";
import { SITE_NAME } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_NAME;

export default async function Image({ params }: LocaleParams) {
  const locale = await resolveLocaleParam(params);
  const tagline = getDictionary(locale).site.tagline;
  return cachedOgImage(`home/${locale}/${tagline}`, () =>
    renderOgImage(tagline, locale),
  );
}
