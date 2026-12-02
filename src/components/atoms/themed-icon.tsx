import { IconSizes, ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { ComponentType } from "react";
import { SvgProps } from "react-native-svg";

export type Icon = ComponentType<SvgProps>;
type IconSize = keyof typeof IconSizes;

type ThemedIconProps = {
  icon: Icon;
  size?: IconSize;
  color?: ThemeColor;
};

export default function ThemedIcon({
  icon: IconComponent,
  size = "small",
  color = "text",
}: ThemedIconProps) {
  const theme = useTheme();
  const sizeValue = IconSizes[size];
  return (
    <IconComponent
      width={sizeValue}
      height={sizeValue}
      strokeWidth={2.3}
      color={theme[color]}
    />
  );
}
