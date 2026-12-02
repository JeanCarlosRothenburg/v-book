import { Radius, Spacing, ThemeColor } from "@/constants/theme";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Pressable, StyleSheet } from "react-native";
import ThemedIcon, { Icon } from "../atoms/themed-icon";
import { ThemedText } from "../atoms/themed-text";

type Props = {
  icon: Icon;
  label: string;
  focused: boolean;
  onPress: () => void;
};

export default function NavItem({ icon, label, focused, onPress }: Props) {
  const tint = useThemeColor("tint");
  const onTint = useThemeColor("onTint");
  const text = useThemeColor("text");
  const contentColor: ThemeColor = focused ? "onTint" : "text";
  const bgColor = focused ? tint : "transparent";
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      style={[styles.navItem, { backgroundColor: bgColor }]}
    >
      <ThemedIcon icon={icon} size="medium" color={contentColor} />
      <ThemedText type="xSmallBold" themeColor={contentColor}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  navItem: {
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Radius.large,
  },
});
