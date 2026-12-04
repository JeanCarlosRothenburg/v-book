import { NavArrowRight } from "iconoir-react-native";
import { Pressable, StyleSheet } from "react-native";

import ThemedIcon, { Icon } from "@/components/atoms/themed-icon";
import { ThemedText } from "@/components/atoms/themed-text";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

type Props = {
  icon: Icon;
  rotulo: string;
  onPress?: () => void;
};

// Linha tocável de menu: ícone, texto e seta à direita (tela Perfil).
export function MenuRow({ icon, rotulo, onPress }: Props) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={rotulo}
      style={({ pressed }) => [
        styles.linha,
        { backgroundColor: theme.backgroundElement },
        pressed && styles.pressed,
      ]}
    >
      <ThemedIcon icon={icon} size="medium" />
      <ThemedText style={styles.rotulo}>{rotulo}</ThemedText>
      <ThemedIcon icon={NavArrowRight} size="medium" color="textSecondary" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  linha: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  rotulo: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
});
