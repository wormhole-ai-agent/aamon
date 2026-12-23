import { FALLBACK_LOCALE, LOCALE_META } from "./i18n/config";
import type { Locale } from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";
import { localizedPath } from "./i18n/routing";
import { ABOUT_PATH, postPath } from "./i18n/seo";
import type { LocalizedPost } from "./posts";
import { AUTHOR_NAME, SITE_NAME, SITE_URL, siteTitle } from "./site";

const websiteId = (locale: Locale) => `${SITE_URL}/#website-${locale}`;
const authorId = `${SITE_URL}/#author`;

const author = {
  "@type": "Person",
  "@id": authorId,
  name: AUTHOR_NAME,
  url: `${SITE_URL}${localizedPath(FALLBACK_LOCALE, ABOUT_PATH)}`,
};

export function websiteGraph(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId(locale),
        name: SITE_NAME,
        alternateName: siteTitle(locale),
        url: `${SITE_URL}${localizedPath(locale)}`,
        description: getDictionary(locale).site.description,
        inLanguage: LOCALE_META[locale].htmlLang,
        publisher: { "@id": authorId },
      },
      author,
    ],
  };
}

export function blogPostingGraph(post: LocalizedPost) {
  const url = `${SITE_URL}${localizedPath(post.contentLocale, postPath(post.slug))}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.excerpt || undefined,
        articleSection: post.category?.name,
        url,
        image: `${url}/opengraph-image`,
        mainEntityOfPage: url,
        inLanguage: LOCALE_META[post.contentLocale].htmlLang,
        datePublished: post.publishedAt?.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        author: { "@id": authorId },
        publisher: { "@id": authorId },
        isPartOf: { "@id": websiteId(post.contentLocale) },
      },
      author,
    ],
  };
}
