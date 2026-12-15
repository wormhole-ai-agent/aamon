"use client";

import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";
import { useDictionary } from "@/components/i18n-provider";
import { ResponsiveMenu } from "@/components/responsive-menu";
import { THEME_COOKIE, THEMES } from "@/lib/theme";
import type { Theme } from "@/lib/theme";

const ONE_YEAR = 60 * 60 * 24 * 365;

const icons: Record<Theme, React.ReactNode> = {
  light: <SunIcon />,
  dark: <MoonIcon />,
  system: <MonitorIcon />,
};

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  if (theme !== "system") {
    root.classList.add(theme);
  }
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

export function ThemeMenu({ initialTheme }: { initialTheme: Theme }) {
  const [theme, setTheme] = useState(initialTheme);
  const { preferences } = useDictionary();
  return (
    <ResponsiveMenu
      icon={icons[theme]}
      label={preferences.theme}
      value={theme}
      options={THEMES.map((value) => ({
        value,
        label: preferences.themes[value],
        icon: icons[value],
      }))}
      onValueChange={(next) => {
        setTheme(next);
        applyTheme(next);
      }}
    />
  );
}
