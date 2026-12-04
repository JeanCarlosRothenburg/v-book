import { GlassSurface } from "@/components/atoms/glass-surface";
import { tabIcons } from "@/constants/tabs";
import { Radius, Spacing } from "@/constants/theme";
import { BottomTabBarProps } from "expo-router/build/layouts/TabsClient.js";
import { StyleSheet } from "react-native";
import NavItem from "../molecules/nav-item";

export default function NavBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  return (
    <GlassSurface
      style={[
        styles.glassView,
        {
          bottom: insets.bottom + Spacing.four,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const onPress = () => {
          const event = emitter.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (state.index !== index && !event.defaultPrevented)
            navigateToTab(route.key);
        };
        const { options } = descriptors[route.key];
        return (
          <NavItem
            key={route.key}
            icon={tabIcons[route.name]}
            label={options.title ?? route.name}
            focused={state.index === index}
            onPress={onPress}
          />
        );
      })}
    </GlassSurface>
  );
}

const styles = StyleSheet.create({
  glassView: {
    left: Spacing.four,
    right: Spacing.four,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    position: "absolute",
    padding: Spacing.one,
    borderRadius: Radius.full,
  },
});
