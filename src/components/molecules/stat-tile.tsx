import { StyleSheet } from "react-native";

import { ThemedText } from "@/components/atoms/themed-text";
import { ThemedView } from "@/components/atoms/themed-view";
import { Spacing } from "@/constants/theme";

type Props = {
  valor: string; // já formatado (ex.: '2.095', '4,3')
  rotulo: string;
};

// Quadro com um número em destaque e o rótulo embaixo (resumo de leitura do Perfil).
export function StatTile({ valor, rotulo }: Props) {
  return (
    <ThemedView type="backgroundElement" style={styles.quadro}>
      <ThemedText type="subtitle" style={styles.valor}>
        {valor}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary">
        {rotulo}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  quadro: {
    flex: 1,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  valor: {
    fontSize: 28,
    lineHeight: 36,
  },
});
