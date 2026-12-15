import { cookies } from "next/headers";
import { cache } from "react";
import { parseTheme, THEME_COOKIE } from "./theme";
import type { Theme } from "./theme";

export const getRequestTheme = cache(async (): Promise<Theme> => {
  const store = await cookies();
  return parseTheme(store.get(THEME_COOKIE)?.value);
});
