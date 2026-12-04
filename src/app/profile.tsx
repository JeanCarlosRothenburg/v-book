import { Bell, LogOut, Settings } from "iconoir-react-native";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Avatar } from "@/components/atoms/avatar";
import { ThemedText } from "@/components/atoms/themed-text";
import { ThemedView } from "@/components/atoms/themed-view";
import { MenuRow } from "@/components/molecules/menu-row";
import { ReadingSummary } from "@/components/organisms/reading-summary";
import { MaxContentWidth, Spacing } from "@/constants/theme";
import { getReadingSummary } from "@/features/library/repository";
import { getCurrentUser } from "@/features/user/repository";
import { useTheme } from "@/hooks/use-theme";
import { getInitials } from "@/utils/get-initials";

// Tela PERFIL: dados do usuário, resumo de leitura e atalhos da conta.
// Abre pelo círculo com as iniciais na barra do topo.
export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const usuario = getCurrentUser();
  const resumo = getReadingSummary();

  // Ações da conta. Ainda não existem as telas de configurações e de notificações,
  // nem o login: quando existirem, troque os corpos abaixo.
  const abrirConfiguracoes = () => {
    // TODO: navegar para a tela de configurações
  };
  const abrirNotificacoes = () => {
    // TODO: navegar para a tela de notificações
  };
  const sair = () => {
    // TODO: encerrar a sessão quando existir login
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        { paddingBottom: insets.bottom + Spacing.four },
      ]}
    >
      <ThemedView style={styles.container}>
        <View style={styles.usuario}>
          <Avatar iniciais={getInitials(usuario.nome)} tamanho={72} />
          <ThemedText type="subtitle" style={styles.nome}>
            {usuario.nome}
          </ThemedText>
          <ThemedText themeColor="textSecondary">{usuario.email}</ThemedText>
        </View>

        <ReadingSummary resumo={resumo} />

        <View style={styles.menu}>
          <MenuRow icon={Settings} rotulo="Configurações" onPress={abrirConfiguracoes} />
          <MenuRow icon={Bell} rotulo="Notificações" onPress={abrirNotificacoes} />
          <MenuRow icon={LogOut} rotulo="Sair" onPress={sair} />
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: "center",
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.four,
  },
  container: {
    width: "100%",
    maxWidth: MaxContentWidth,
    gap: Spacing.four,
  },
  usuario: {
    alignItems: "center",
    gap: Spacing.one,
  },
  nome: {
    fontSize: 24,
    lineHeight: 32,
    marginTop: Spacing.two,
  },
  menu: {
    gap: Spacing.two,
  },
});
