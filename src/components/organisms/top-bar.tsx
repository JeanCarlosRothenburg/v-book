import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { ThemedText } from "@/components/atoms/themed-text";
import { AvatarButton } from "@/components/molecules/avatar-button";
import { IconButton } from "@/components/molecules/icon-button";
import { Spacing } from "@/constants/theme";
import { Bell, Settings } from "iconoir-react-native";

type Props = {
  titulo: string;
  onPressConfiguracoes?: () => void; // engrenagem
  onPressNotificacoes?: () => void; // sino
  iniciais?: string; // quando informado, mostra o círculo que abre o Perfil
  onPressPerfil?: () => void;
  style?: StyleProp<ViewStyle>;
};

// Barra do topo das telas: título à esquerda; engrenagem, sino e perfil à direita.
export function TopBar({
  titulo,
  onPressConfiguracoes,
  onPressNotificacoes,
  iniciais,
  onPressPerfil,
  style,
}: Props) {
  return (
    <View style={[styles.barra, style]}>
      <ThemedText type="subtitle">{titulo}</ThemedText>
      <View style={styles.acoes}>
        <IconButton
          icon={Settings}
          label="Configurações"
          onPress={onPressConfiguracoes}
        />
        <IconButton
          icon={Bell}
          label="Notificações"
          onPress={onPressNotificacoes}
        />
        {iniciais && <AvatarButton iniciais={iniciais} onPress={onPressPerfil} />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.three,
  },
  acoes: {
    flexDirection: "row",
    gap: Spacing.two,
  },
});
