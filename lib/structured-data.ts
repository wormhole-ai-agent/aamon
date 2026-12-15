import type { Post } from "@/db/schema";
import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

const websiteId = `${SITE_URL}/#website`;
const authorId = `${SITE_URL}/#author`;

const author = {
  "@type": "Person",
  "@id": authorId,
  name: AUTHOR_NAME,
  url: SITE_URL,
};

export function websiteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "zh-TW",
        publisher: { "@id": authorId },
      },
      author,
    ],
  };
}

export function blogPostingGraph(post: Post) {
  const url = `${SITE_URL}/posts/${post.slug}`;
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
        inLanguage: "zh-TW",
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
