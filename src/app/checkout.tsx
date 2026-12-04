import { router } from "expo-router";
import { CheckCircle } from "iconoir-react-native";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/atoms/themed-text";
import { ThemedView } from "@/components/atoms/themed-view";
import { Notice } from "@/components/molecules/notice";
import { SummaryRow } from "@/components/molecules/summary-row";
import { CheckoutBar } from "@/components/organisms/checkout-bar";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { useCart } from "@/features/cart/cart-context";
import { useTheme } from "@/hooks/use-theme";

// Tela FINALIZAR COMPRA: resumo do pedido e confirmação. Ainda não há forma de
// pagamento: confirmar só esvazia o carrinho e mostra "Compra concluída".
export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { livros, total, clearCart } = useCart();
  const [concluida, setConcluida] = useState(false);

  const confirmar = () => {
    // TODO: enviar o pedido para o back (POST /pedidos) quando a API existir
    clearCart();
    setConcluida(true);
  };
  const voltarParaLoja = () => router.dismissTo("/");

  if (concluida || livros.length === 0) {
    return (
      <ScrollView
        style={{ backgroundColor: theme.background }}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + Spacing.four }]}
      >
        <ThemedView style={styles.container}>
          {concluida ? (
            <Notice
              icon={CheckCircle}
              titulo="Compra concluída"
              texto="Obrigado pela compra!"
              rotuloBotao="Voltar para a Loja"
              onPress={voltarParaLoja}
            />
          ) : (
            <Notice
              titulo="Seu carrinho está vazio."
              rotuloBotao="Ver a Loja"
              onPress={voltarParaLoja}
            />
          )}
        </ThemedView>
      </ScrollView>
    );
  }

  return (
    <View style={[styles.tela, { backgroundColor: theme.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          // espaço para a barra fixa de "Confirmar compra" não cobrir o último livro
          { paddingBottom: insets.bottom + Spacing.six * 2 },
        ]}
      >
        <ThemedView style={styles.container}>
          <ThemedText type="default" style={styles.titulo}>
            Resumo do pedido
          </ThemedText>

          {livros.map((livro) => (
            <SummaryRow key={livro.id} rotulo={livro.titulo} detalhe={livro.autor} valor={livro.preco} />
          ))}

          <View style={[styles.divisoria, { backgroundColor: theme.border }]} />
          <SummaryRow rotulo="Total" valor={total} destaque />
        </ThemedView>
      </ScrollView>

      <CheckoutBar onConfirmar={confirmar} />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.four,
  },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "700",
  },
  divisoria: {
    height: 1,
  },
});
