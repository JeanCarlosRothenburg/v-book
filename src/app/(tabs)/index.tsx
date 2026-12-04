import { router } from 'expo-router';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedView } from '@/components/atoms/themed-view';
import { BookSection } from '@/components/organisms/book-section';
import { TopBar } from '@/components/organisms/top-bar';
import { BookGenderLabels } from '@/constants/book';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { getCurrentUser } from '@/features/user/repository';
import { useBooks } from '@/hooks/use-books';
import { useTheme } from '@/hooks/use-theme';
import { getInitials } from '@/utils/get-initials';

// Tela INICIAL: uma seção por gênero, cada uma com uma fileira de livros que rola para o lado.
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const books = useBooks();

  // Ações do topo. Ainda não existem as telas de configurações e de notificações:
  // quando existirem, troque os corpos abaixo por `router.push('/configuracoes')` etc.
  const abrirConfiguracoes = () => {
    // TODO: navegar para a tela de configurações
  };
  const abrirNotificacoes = () => {
    // TODO: navegar para a tela de notificações
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop:
            Platform.OS === 'web' ? Spacing.six : insets.top + Spacing.three,
          paddingBottom: Spacing.four,
        },
      ]}
    >
      <ThemedView style={styles.container}>
        <TopBar
          titulo="Início"
          onPressConfiguracoes={abrirConfiguracoes}
          onPressNotificacoes={abrirNotificacoes}
          iniciais={getInitials(getCurrentUser().nome)}
          onPressPerfil={() => router.push('/profile')}
        />

        {Object.entries(BookGenderLabels).map(([gender, label]) => (
          <BookSection
            key={gender}
            titulo={label}
            livros={books.filter((book) => book.gender === gender)}
          />
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.four,
  },
});
