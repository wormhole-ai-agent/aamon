import { getDb } from "@/db";
import { LOCALE_META } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import type { LocaleParams } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import { postPath } from "@/lib/i18n/seo";
import { listPublished } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 3600;

const XML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

const XML_FORBIDDEN =
  /[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu;

function stripForbidden(value: string): string {
  return value.replaceAll(XML_FORBIDDEN, "");
}

function escapeXml(value: string): string {
  return stripForbidden(value).replaceAll(
    /[&<>"']/g,
    (char) => XML_ESCAPES[char] ?? char,
  );
}

function lastBuild(posts: ReadonlyArray<{ updatedAt: Date }>): Date {
  const latest = Math.max(...posts.map((post) => post.updatedAt.getTime()));
  return Number.isFinite(latest) ? new Date(latest) : new Date();
}

export async function GET(_request: Request, { params }: LocaleParams) {
  const locale = await resolveLocaleParam(params);
  const posts = (await listPublished(getDb(), locale)).filter(
    (post) => !post.isFallback,
  );
  const home = `${SITE_URL}${localizedPath(locale)}`;
  const items = posts.map((post) => {
    const url = `${SITE_URL}${localizedPath(locale, postPath(post.slug))}`;
    return [
      "<item>",
      `<title>${escapeXml(post.title)}</title>`,
      `<link>${escapeXml(url)}</link>`,
      `<guid isPermaLink="true">${escapeXml(url)}</guid>`,
      post.publishedAt
        ? `<pubDate>${post.publishedAt.toUTCString()}</pubDate>`
        : "",
      post.category
        ? `<category>${escapeXml(post.category.name)}</category>`
        : "",
      post.excerpt
        ? `<description>${escapeXml(post.excerpt)}</description>`
        : "",
      "</item>",
    ].join("");
  });
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0"><channel>',
    `<title>${escapeXml(SITE_NAME)}</title>`,
    `<link>${escapeXml(home)}</link>`,
    `<description>${escapeXml(getDictionary(locale).site.description)}</description>`,
    `<language>${LOCALE_META[locale].htmlLang}</language>`,
    `<lastBuildDate>${lastBuild(posts).toUTCString()}</lastBuildDate>`,
    ...items,
    "</channel></rss>",
  ].join("");
  return new Response(body, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=300, s-maxage=300",
    },
  });
}
