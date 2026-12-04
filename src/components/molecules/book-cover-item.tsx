import { Pressable, StyleSheet } from 'react-native';

import { BookCover } from '@/components/atoms/book-cover';
import { ThemedText } from '@/components/atoms/themed-text';
import { Spacing } from '@/constants/theme';
import type { Book } from '@/types/book';
import { openBookDetails } from '@/utils/navigation';

// Tamanho de cada "quadrado" de livro. Mude aqui para deixar maior ou menor.
export const COVER_WIDTH = 120;
export const COVER_HEIGHT = 150;

type Props = {
  livro: Book;
};

// Item da fileira da tela inicial: imagem da capa + autor embaixo.
export function BookCoverItem({ livro }: Props) {
  return (
    <Pressable
      onPress={() => openBookDetails(livro.id)}
      style={({ pressed }) => [styles.item, pressed && styles.pressed]}
    >
      <BookCover
        titulo={livro.title}
        source={livro.cover_url ? { uri: livro.cover_url } : undefined}
        width={COVER_WIDTH}
        height={COVER_HEIGHT}
      />
      <ThemedText type="smallBold" numberOfLines={1}>
        {livro.title}
      </ThemedText>
      <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
        {livro.author?.name}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    width: COVER_WIDTH,
    gap: Spacing.one,
  },
  pressed: {
    opacity: 0.7,
  },
});
