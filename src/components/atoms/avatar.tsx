import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/atoms/themed-text";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  iniciais: string;
  tamanho?: number; // largura e altura do círculo
};

// Círculo com as iniciais do usuário (topo das telas e tela Perfil).
export function Avatar({ iniciais, tamanho = 40 }: Props) {
  const theme = useTheme();
  const fontSize = Math.round(tamanho * 0.4);

  return (
    <View
      style={[
        styles.circulo,
        {
          width: tamanho,
          height: tamanho,
          borderRadius: tamanho / 2,
          backgroundColor: theme.tint,
        },
      ]}
    >
      <ThemedText
        type="smallBold"
        themeColor="onTint"
        style={{ fontSize, lineHeight: Math.round(fontSize * 1.3) }}
      >
        {iniciais}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  circulo: {
    alignItems: "center",
    justifyContent: "center",
  },
});
