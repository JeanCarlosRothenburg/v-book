import { router } from "expo-router";
import { Platform, ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/atoms/button";
import { ThemedText } from "@/components/atoms/themed-text";
import { ThemedView } from "@/components/atoms/themed-view";
import { CartItem } from "@/components/molecules/cart-item";
import { Notice } from "@/components/molecules/notice";
import { SummaryRow } from "@/components/molecules/summary-row";
import { TopBar } from "@/components/organisms/top-bar";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { useCart } from "@/features/cart/cart-context";
import { getCurrentUser } from "@/features/user/repository";
import { useTheme } from "@/hooks/use-theme";
import { getInitials } from "@/utils/get-initials";

// Espaço no fim da lista para a barra de abas flutuante (≈ 62 px de altura,
// a 24 px do rodapé) não cobrir o botão "Finalizar compra".
const NAV_BAR_SPACE = Spacing.six + Spacing.five + Spacing.three;

// Tela CARRINHO: livros escolhidos (digitais, um de cada), total e "Finalizar compra".
// Por enquanto começa com livros de teste (features/cart/repository/local).
export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { livros, total, removeFromCart } = useCart();

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Platform.OS === "web" ? Spacing.six : insets.top + Spacing.three,
          paddingBottom: insets.bottom + NAV_BAR_SPACE,
        },
      ]}
    >
      <ThemedView style={styles.container}>
        <TopBar
          titulo="Carrinho"
          iniciais={getInitials(getCurrentUser().nome)}
          onPressPerfil={() => router.push("/profile")}
          style={styles.topo}
        />

        {livros.length === 0 ? (
          <Notice
            titulo="Seu carrinho está vazio."
            rotuloBotao="Ver a Loja"
            onPress={() => router.navigate("/")}
          />
        ) : (
          <>
            <ThemedText themeColor="textSecondary">
              {livros.length} {livros.length === 1 ? "livro" : "livros"}
            </ThemedText>

            {livros.map((livro) => (
              <CartItem key={livro.id} livro={livro} onRemover={() => removeFromCart(livro.id)} />
            ))}

            <SummaryRow rotulo="Total" valor={total} destaque />
            <Button rotulo="Finalizar compra" onPress={() => router.push("/checkout")} />
          </>
        )}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: "center",
    paddingHorizontal: Spacing.three,
  },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
  },
  topo: {
    paddingHorizontal: 0, // a tela já tem padding horizontal
  },
});
