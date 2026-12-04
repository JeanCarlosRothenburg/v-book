import { Pressable, StyleSheet } from "react-native";

import { Avatar } from "@/components/atoms/avatar";
import { Spacing } from "@/constants/theme";

type Props = {
  iniciais: string;
  onPress?: () => void;
};

// Círculo com as iniciais que abre o Perfil (barra do topo).
export function AvatarButton({ iniciais, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Abrir perfil"
      hitSlop={Spacing.two}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <Avatar iniciais={iniciais} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
});
