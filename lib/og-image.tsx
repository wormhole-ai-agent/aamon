import { ImageResponse } from "next/og";
import { SITE_NAME } from "./site";

export const ogSize = { width: 1200, height: 630 };

async function loadFont(text: string): Promise<ArrayBuffer | null> {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@700&text=${encodeURIComponent(text)}`,
  ).then((response) => (response.ok ? response.text() : ""));
  const url = /src: url\((.+?)\) format/.exec(css)?.[1];
  if (!url) {
    return null;
  }
  const response = await fetch(url);
  return response.ok ? response.arrayBuffer() : null;
}

export async function renderOgImage(title: string): Promise<ImageResponse> {
  const font = await loadFont(`${SITE_NAME}${title}`);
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
        fontFamily: "Noto Sans TC",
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
        ? [{ name: "Noto Sans TC", data: font, weight: 700, style: "normal" }]
        : [],
    },
  );
}
