import { getDb } from "@/db";
import { LOCALE_META } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveLocaleParam } from "@/lib/i18n/request";
import type { LocaleParams } from "@/lib/i18n/request";
import { localizedPath } from "@/lib/i18n/routing";
import { postPath } from "@/lib/i18n/seo";
import { listPublished } from "@/lib/posts";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const XML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function isXmlSafe(char: string): boolean {
  const code = char.codePointAt(0) ?? 0;
  return code >= 0x20 || code === 0x09 || code === 0x0a || code === 0x0d;
}

function stripForbidden(value: string): string {
  let result = "";
  for (const char of value) {
    if (isXmlSafe(char)) {
      result += char;
    }
  }
  return result;
}

function escapeXml(value: string): string {
  return stripForbidden(value).replaceAll(
    /[&<>"']/g,
    (char) => XML_ESCAPES[char] ?? char,
  );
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
    `<lastBuildDate>${(posts[0]?.updatedAt ?? new Date()).toUTCString()}</lastBuildDate>`,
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
