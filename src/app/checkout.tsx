import { router } from "expo-router";
import { CheckCircle } from "iconoir-react-native";
import { useRef, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ThemedText } from "@/components/atoms/themed-text";
import { ThemedView } from "@/components/atoms/themed-view";
import { Notice } from "@/components/molecules/notice";
import { SummaryRow } from "@/components/molecules/summary-row";
import { CheckoutBar } from "@/components/organisms/checkout-bar";
import ErrorState from "@/components/organisms/error-state";
import LoadingState from "@/components/organisms/loading-state";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { useCart } from "@/hooks/use-cart";
import { useTheme } from "@/hooks/use-theme";

// Tela FINALIZAR COMPRA: resumo do pedido e confirmação. Ainda não há forma de
// pagamento: confirmar passa os livros para a biblioteca e esvazia o carrinho.
export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { items, total, isLoading, error, checkout } = useCart();
  const [concluida, setConcluida] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erroCompra, setErroCompra] = useState<string>();
  // O estado só muda na próxima renderização; o ref barra um segundo toque na hora.
  const enviandoRef = useRef(false);

  const confirmar = async () => {
    if (enviandoRef.current) return;
    enviandoRef.current = true;
    setEnviando(true);
    setErroCompra(undefined);
    try {
      await checkout();
      setConcluida(true);
    } catch (err) {
      // A mensagem na tela é genérica; o erro real fica no console para diagnóstico.
      console.error("Falha ao confirmar a compra:", err);
      setErroCompra("Não foi possível concluir a compra. Confira a conexão e tente de novo.");
    } finally {
      enviandoRef.current = false;
      setEnviando(false);
    }
  };
  const voltarParaLoja = () => router.dismissTo("/");

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState />;

  if (concluida || items.length === 0) {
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
          // (a barra cresce quando mostra a mensagem de erro)
          { paddingBottom: insets.bottom + Spacing.six * (erroCompra ? 3 : 2) },
        ]}
      >
        <ThemedView style={styles.container}>
          <ThemedText type="default" style={styles.titulo}>
            Resumo do pedido
          </ThemedText>

          {items.map((item) => (
            <SummaryRow
              key={item.id}
              rotulo={item.book.title}
              detalhe={item.book.author?.name}
              valor={item.book.price}
            />
          ))}

          <View style={[styles.divisoria, { backgroundColor: theme.border }]} />
          <SummaryRow rotulo="Total" valor={total} destaque />
        </ThemedView>
      </ScrollView>

      <CheckoutBar onConfirmar={confirmar} enviando={enviando} erro={erroCompra} />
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
