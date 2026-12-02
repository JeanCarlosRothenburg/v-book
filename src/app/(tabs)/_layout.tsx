import { Tabs } from "expo-router/js-tabs";

import NavBar from "@/components/organisms/nav-bar";

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <NavBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" options={{ title: "Loja" }} />
      <Tabs.Screen name="cart" options={{ title: "Carrinho" }} />
      <Tabs.Screen name="library" options={{ title: "Biblioteca" }} />
    </Tabs>
  );
}
