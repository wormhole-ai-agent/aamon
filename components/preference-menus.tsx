import { ThemeMenu } from "@/components/theme-menu";
import { getRequestTheme } from "@/lib/request-theme";

export async function PreferenceMenus() {
  const theme = await getRequestTheme();
  return (
    <div className="flex items-center gap-1">
      <ThemeMenu initialTheme={theme} />
    </div>
  );
}
