import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/atoms/themed-text";
import { Spacing } from "@/constants/theme";
import { formatPrice } from "@/utils/format-price";

type Props = {
  rotulo: string;
  detalhe?: string; // segunda linha, menor (ex.: autor)
  valor: number | null; // em reais; null = livro sem preço no banco
  destaque?: boolean; // linha de total: texto maior e em negrito
};

// Linha de resumo: texto à esquerda e preço à direita (carrinho e finalizar compra).
export function SummaryRow({ rotulo, detalhe, valor, destaque = false }: Props) {
  return (
    <View style={styles.linha}>
      <View style={styles.textos}>
        <ThemedText type={destaque ? "default" : "smallBold"} style={destaque && styles.destaque}>
          {rotulo}
        </ThemedText>
        {detalhe && (
          <ThemedText type="small" themeColor="textSecondary">
            {detalhe}
          </ThemedText>
        )}
      </View>
      <ThemedText type={destaque ? "default" : "small"} style={destaque && styles.destaque}>
        {formatPrice(valor)}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: Spacing.three,
  },
  textos: {
    flex: 1,
  },
  destaque: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "700",
  },
});
