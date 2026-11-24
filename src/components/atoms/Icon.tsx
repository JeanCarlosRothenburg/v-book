import Ionicons from "@react-native-vector-icons/ionicons";
import { ComponentProps } from "react";

export const iconSizes = {
  small: 16,
  medium: 24,
  large: 32,
} as const;

type Size = keyof typeof iconSizes;

export type IconProps = {
  name: ComponentProps<typeof Ionicons>["name"];
  size?: Size;
};

export default function Icon({ name, size = "small" }: IconProps) {
  return <Ionicons name={name} size={iconSizes[size]} />;
}
