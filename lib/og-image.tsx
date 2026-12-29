import { waitUntil } from "cloudflare:workers";
import { ImageResponse } from "next/og";
import logoDataUrl from "@/components/logo.png?inline";
import { loadGoogleFont } from "./google-font";
import { SITE_NAME, SITE_URL } from "./site";

export const ogSize = { width: 1200, height: 630 };

const SITE_HOST = new URL(SITE_URL).host;

const FONT_FAMILIES = ["JetBrains Mono", "Noto Sans TC"];

export async function renderOgImage(title: string): Promise<ImageResponse> {
  const text = `${SITE_NAME}${SITE_HOST}${title}`;
  const fonts = (
    await Promise.all(
      FONT_FAMILIES.map(async (name) => ({
        name,
        data: await loadGoogleFont(name, text),
      })),
    )
  ).flatMap(({ name, data }) =>
    data
      ? [{ name, data, weight: 700 as const, style: "normal" as const }]
      : [],
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#080b08",
        color: "#6fdb55",
        fontFamily: FONT_FAMILIES.map((name) => `"${name}"`).join(", "),
      }}
    >
      <div
        style={{
          width: 120,
          height: 120,
          backgroundImage: `url(${logoDataUrl})`,
          backgroundSize: "120px 120px",
        }}
      />
      <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.3 }}>
        {title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 32,
          color: "#93c089",
        }}
      >
        <div>{SITE_NAME}</div>
        <div>{SITE_HOST}</div>
      </div>
    </div>,
    {
      ...ogSize,
      headers: {
        "cache-control":
          fonts.length === FONT_FAMILIES.length
            ? "public, max-age=86400"
            : "no-store",
      },
      fonts,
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
  const cacheKey = new Request(
    `${SITE_URL}/__og/v2/${encodeURIComponent(key)}`,
  );
  const hit = await caches.default.match(cacheKey);
  if (hit) {
    return hit;
  }
  const response = await render();
  if (response.headers.get("cache-control") !== "no-store") {
    waitUntil(caches.default.put(cacheKey, response.clone()));
  }
  return response;
}
