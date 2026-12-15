import { LocaleMenu } from "@/components/locale-menu";
import { ThemeMenu } from "@/components/theme-menu";
import { getRequestTheme } from "@/lib/request-theme";

export async function PreferenceMenus() {
  const theme = await getRequestTheme();
  return (
    <div className="flex items-center gap-1">
      <LocaleMenu />
      <ThemeMenu initialTheme={theme} />
    </div>
  );
}
