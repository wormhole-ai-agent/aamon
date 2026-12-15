import type { Post } from "@/db/schema";
import { LOCALE_META, SOURCE_LOCALE } from "./i18n/config";
import type { Locale } from "./i18n/config";
import { getDictionary } from "./i18n/dictionaries";
import { localizedPath } from "./i18n/routing";
import { AUTHOR_NAME, SITE_NAME, SITE_URL } from "./site";

const websiteId = `${SITE_URL}/#website`;
const authorId = `${SITE_URL}/#author`;

const author = {
  "@type": "Person",
  "@id": authorId,
  name: AUTHOR_NAME,
  url: SITE_URL,
};

export function websiteGraph(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        url: `${SITE_URL}${localizedPath(locale)}`,
        description: getDictionary(locale).site.description,
        inLanguage: LOCALE_META[locale].htmlLang,
        publisher: { "@id": authorId },
      },
      author,
    ],
  };
}

export function blogPostingGraph(post: Post) {
  const url = `${SITE_URL}${localizedPath(SOURCE_LOCALE, `/posts/${post.slug}`)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.excerpt || undefined,
        url,
        mainEntityOfPage: url,
        inLanguage: LOCALE_META[SOURCE_LOCALE].htmlLang,
        datePublished: post.publishedAt?.toISOString(),
        dateModified: post.updatedAt.toISOString(),
        author: { "@id": authorId },
        publisher: { "@id": authorId },
        isPartOf: { "@id": websiteId },
      },
      author,
    ],
  };
}
