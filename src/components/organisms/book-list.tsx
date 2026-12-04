import { StyleSheet } from 'react-native';

import { ThemedView } from '@/components/atoms/themed-view';
import { BookCard } from '@/components/molecules/book-card';
import EmptyState from '@/components/organisms/empty-state';
import { Spacing } from '@/constants/theme';
import type { Book } from '@/types/book';
import { Book as BookIcon } from 'iconoir-react-native';

// Lista vertical de livros (tela Estante) com a mensagem de lista vazia.
export function BookList({ livros }: { livros: Book[] }) {
  return (
    <ThemedView style={styles.lista}>
      {livros.map((livro) => (
        <BookCard key={livro.id} livro={livro} />
      ))}

      {livros.length === 0 && (
        <EmptyState icon={BookIcon} message="Nenhum livro encontrado." />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  lista: {
    gap: Spacing.three,
  },
});
