import { Pressable, StyleSheet } from "react-native";

import { IconSizes, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import ThemedIcon, { Icon } from "../atoms/themed-icon";

type Props = {
  icon: Icon;
  label: string; // texto lido por leitores de tela
  size?: keyof typeof IconSizes;
  onPress?: () => void;
};

// Botão redondo só com ícone (engrenagem, sino...).
export function IconButton({ icon, label, size = "medium", onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={Spacing.two}
      style={({ pressed }) => [
        styles.botao,
        { backgroundColor: theme.backgroundElement },
        pressed && styles.pressed,
      ]}
    >
      <ThemedIcon icon={icon} size={size} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
});
