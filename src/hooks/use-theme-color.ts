import { ThemeColor } from "@/constants/theme";
import { useTheme } from "./use-theme";

export function useThemeColor(color: ThemeColor) {
  const theme = useTheme();
  return theme[color];
}
