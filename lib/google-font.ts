import type { Locale } from "./i18n/config";

export function fontFamilies(locale: Locale): Array<string> {
  return ["JetBrains Mono", locale === "zh" ? "Noto Sans SC" : "Noto Sans TC"];
}

async function fetchOk(url: string): Promise<Response | null> {
  try {
    const response = await fetch(url);
    return response.ok ? response : null;
  } catch {
    return null;
  }
}

export async function loadGoogleFont(
  family: string,
  text: string,
): Promise<ArrayBuffer | null> {
  const css = await fetchOk(
    `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@700&text=${encodeURIComponent(text)}`,
  );
  const url = /src: url\((.+?)\) format/.exec((await css?.text()) ?? "")?.[1];
  const font = url ? await fetchOk(url) : null;
  return (await font?.arrayBuffer()) ?? null;
}
