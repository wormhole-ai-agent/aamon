const BASE = "http://redirect.invalid";

function hasForbiddenChar(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code <= 0x1f || code === 0x7f || code === 0x5c) {
      return true;
    }
  }
  return false;
}

export function safeRedirect(
  value: string | Array<string> | null | undefined,
  fallback: string,
): string {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    hasForbiddenChar(value)
  ) {
    return fallback;
  }
  const url = URL.parse(value, BASE);
  if (url === null || url.origin !== BASE || url.pathname.startsWith("//")) {
    return fallback;
  }
  return value;
}
