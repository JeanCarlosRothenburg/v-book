import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";

import { AnimatedSplashOverlay } from "@/components/organisms/animated-icon";
import { CartProvider } from "@/features/cart/cart-context";
import { useColorScheme } from "@/hooks/use-color-scheme";

SplashScreen.preventAutoHideAsync();

// Ao abrir direto uma tela da pilha (ex.: /profile ou /checkout pela URL ou por link),
// as abas ficam por baixo dela, para o "Voltar" do cabeçalho ter para onde ir.
export const unstable_settings = { anchor: "(tabs)" };

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <CartProvider>
        <AnimatedSplashOverlay />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="checkout"
            options={{ headerShown: true, title: "Finalizar compra", headerBackTitle: "Voltar" }}
          />
          <Stack.Screen
            name="profile"
            options={{ headerShown: true, title: "Perfil", headerBackTitle: "Voltar" }}
          />
        </Stack>
      </CartProvider>
    </ThemeProvider>
  );
}
