import { router } from 'expo-router';
import { useState } from 'react';
import { Platform, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/atoms/themed-text';
import { ThemedView } from '@/components/atoms/themed-view';
import { SearchBar } from '@/components/molecules/search-bar';
import { BookList } from '@/components/organisms/book-list';
import ErrorState from '@/components/organisms/error-state';
import LoadingState from '@/components/organisms/loading-state';
import { TopBar } from '@/components/organisms/top-bar';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { getCurrentUser } from '@/features/user/repository';
import { useLibrary } from '@/hooks/use-library';
import { useTheme } from '@/hooks/use-theme';
import { getInitials } from '@/utils/get-initials';

// Minúsculas e sem acentos, para a busca ignorar os dois.
const normalize = (value: string) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Tela ESTANTE: livros adquiridos, com busca por título ou autor.
export default function LibraryScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const [busca, setBusca] = useState('');
  const { items, isLoading, error } = useLibrary();

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState />;

  const term = normalize(busca.trim());
  const livros = items
    .map((item) => item.book)
    .filter(
      (book) =>
        normalize(book.title).includes(term) ||
        normalize(book.author?.name ?? '').includes(term),
    );

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: Platform.OS === 'web' ? Spacing.six : insets.top + Spacing.three,
          paddingBottom: Spacing.four,
        },
      ]}
      keyboardShouldPersistTaps="handled">
      <ThemedView style={styles.container}>
        <TopBar
          titulo="Estante"
          iniciais={getInitials(getCurrentUser().nome)}
          onPressPerfil={() => router.push('/profile')}
          style={styles.topo}
        />
        <ThemedText themeColor="textSecondary">
          {livros.length} {livros.length === 1 ? 'livro encontrado' : 'livros encontrados'}
        </ThemedText>

        <SearchBar value={busca} onChangeText={setBusca} />

        <BookList livros={livros} />
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
  },
  container: {
    width: '100%',
    maxWidth: MaxContentWidth,
    gap: Spacing.three,
  },
  topo: {
    paddingHorizontal: 0, // a tela já tem padding horizontal
  },
});
