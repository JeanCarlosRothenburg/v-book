import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/atoms/themed-text";
import { StatTile } from "@/components/molecules/stat-tile";
import { Spacing } from "@/constants/theme";
import type { getReadingSummary } from "@/features/library/repository";

type Props = {
  resumo: ReturnType<typeof getReadingSummary>;
};

// Resumo de leitura do Perfil: grade 2x2 com lidos, páginas, nota média e lendo.
export function ReadingSummary({ resumo }: Props) {
  const notaMedia = resumo.averageRating.toFixed(1).replace(".", ",");

  return (
    <View style={styles.secao}>
      <ThemedText type="default" style={styles.titulo}>
        Resumo de leitura
      </ThemedText>
      <View style={styles.fileira}>
        <StatTile valor={String(resumo.total)} rotulo="Lidos" />
        <StatTile valor={resumo.pages.toLocaleString("pt-BR")} rotulo="Páginas" />
      </View>
      <View style={styles.fileira}>
        <StatTile valor={notaMedia} rotulo="Nota média" />
        <StatTile valor={String(resumo.reading)} rotulo="Lendo" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  secao: {
    gap: Spacing.two,
  },
  titulo: {
    fontSize: 20,
    fontWeight: "700",
  },
  fileira: {
    flexDirection: "row",
    gap: Spacing.two,
  },
});
