import { StyleSheet, View } from "react-native";

import { Button } from "@/components/atoms/button";
import ThemedIcon, { Icon } from "@/components/atoms/themed-icon";
import { ThemedText } from "@/components/atoms/themed-text";
import { Spacing } from "@/constants/theme";

type Props = {
  icon?: Icon;
  titulo: string;
  texto?: string;
  rotuloBotao: string;
  onPress: () => void;
};

// Aviso centralizado com um botão (carrinho vazio, compra concluída).
export function Notice({ icon, titulo, texto, rotuloBotao, onPress }: Props) {
  return (
    <View style={styles.aviso}>
      {icon && <ThemedIcon icon={icon} size="large" color="tint" />}
      <ThemedText type="default" style={styles.titulo}>
        {titulo}
      </ThemedText>
      {texto && <ThemedText themeColor="textSecondary">{texto}</ThemedText>}
      <View style={styles.botao}>
        <Button rotulo={rotuloBotao} onPress={onPress} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  aviso: {
    alignItems: "center",
    gap: Spacing.two,
    paddingVertical: Spacing.five,
  },
  titulo: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "700",
    textAlign: "center",
  },
  botao: {
    alignSelf: "stretch",
    marginTop: Spacing.three,
  },
});
