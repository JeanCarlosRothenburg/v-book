import { BottomTabBarProps } from "expo-router/build/layouts/TabsClient.js";
import { View } from "react-native";

export default function NavBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  return (
    <View style={{ flexDirection: "row", paddingBottom: insets.bottom }}>
      {state.routes.filter((route) => icons[route.name]).map()}
    </View>
  );
}
