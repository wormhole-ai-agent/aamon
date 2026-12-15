import { waitUntil } from "cloudflare:workers";
import { ImageResponse } from "next/og";
import type { Locale } from "./i18n/config";
import { SITE_NAME, SITE_URL } from "./site";

export const ogSize = { width: 1200, height: 630 };

const FONT_FAMILY: Record<Locale, string> = {
  "zh-TW": "Noto Sans TC",
  zh: "Noto Sans SC",
  en: "Noto Sans",
};

async function loadFont(
  family: string,
  text: string,
): Promise<ArrayBuffer | null> {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@700&text=${encodeURIComponent(text)}`,
  ).then((response) => (response.ok ? response.text() : ""));
  const url = /src: url\((.+?)\) format/.exec(css)?.[1];
  if (!url) {
    return null;
  }
  const response = await fetch(url);
  return response.ok ? response.arrayBuffer() : null;
}

export async function renderOgImage(
  title: string,
  locale: Locale,
): Promise<ImageResponse> {
  const family = FONT_FAMILY[locale];
  const font = await loadFont(family, `${SITE_NAME}${title}`);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#ffffff",
        color: "#0a0a0a",
        fontFamily: family,
      }}
    >
      <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.3 }}>
        {title}
      </div>
      <div style={{ fontSize: 32, color: "#737373" }}>{SITE_NAME}</div>
    </div>,
    {
      ...ogSize,
      headers: { "cache-control": "public, max-age=86400" },
      fonts: font
        ? [{ name: family, data: font, weight: 700, style: "normal" }]
        : [],
    },
  );
}

declare global {
  interface CacheStorage {
    default: Cache;
  }
}

export async function cachedOgImage(
  key: string,
  render: () => Promise<Response>,
): Promise<Response> {
  const cacheKey = new Request(`${SITE_URL}/__og/${encodeURIComponent(key)}`);
  const hit = await caches.default.match(cacheKey);
  if (hit) {
    return hit;
  }
  const response = await render();
  waitUntil(caches.default.put(cacheKey, response.clone()));
  return response;
}
