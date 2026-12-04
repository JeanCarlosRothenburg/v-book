import { Pressable, StyleSheet } from 'react-native';

import { BookCover } from '@/components/atoms/book-cover';
import { ThemedText } from '@/components/atoms/themed-text';
import { ThemedView } from '@/components/atoms/themed-view';
import { BookGenderLabels } from '@/constants/book';
import { Spacing } from '@/constants/theme';
import type { Book } from '@/types/book';
import { openReader } from '@/utils/navigation';

const COVER_WIDTH = 96;
const COVER_HEIGHT = 128;

// Card da Estante: título, capa logo abaixo do título e depois os detalhes.
export function BookCard({ livro }: { livro: Book }) {
  return (
    <Pressable onPress={() => openReader(livro.id)}>
      <ThemedView type="backgroundElement" style={styles.card}>
        <ThemedText type="smallBold">{livro.title}</ThemedText>
        <BookCover
          titulo={livro.title}
          source={livro.cover_url ? { uri: livro.cover_url } : undefined}
          width={COVER_WIDTH}
          height={COVER_HEIGHT}
        />
        <ThemedText type="small" themeColor="textSecondary">
          {livro.author?.name} · {BookGenderLabels[livro.gender]}
        </ThemedText>
      </ThemedView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
});
