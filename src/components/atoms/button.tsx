import { Pressable, StyleSheet } from "react-native";

import { ThemedText } from "@/components/atoms/themed-text";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  rotulo: string;
  onPress?: () => void;
  variante?: "primario" | "secundario"; // primário = cor de destaque do tema
};

// Botão de ação com texto (Finalizar compra, Confirmar compra, Ver a Loja...).
// Ocupa toda a largura de onde for colocado.
export function Button({ rotulo, onPress, variante = "primario" }: Props) {
  const theme = useTheme();
  const primario = variante === "primario";

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.botao,
        { backgroundColor: primario ? theme.tint : theme.backgroundElement },
        pressed && styles.pressed,
      ]}
    >
      <ThemedText
        type="smallBold"
        style={[styles.rotulo, { color: primario ? theme.onTint : theme.text }]}
      >
        {rotulo}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: Radius.large,
  },
  rotulo: {
    fontSize: 16,
    lineHeight: 24,
  },
  pressed: {
    opacity: 0.7,
  },
});
