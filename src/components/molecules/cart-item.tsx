import { Trash } from "iconoir-react-native";
import { Pressable, StyleSheet, View } from "react-native";

import { BookCover } from "@/components/atoms/book-cover";
import ThemedIcon from "@/components/atoms/themed-icon";
import { ThemedText } from "@/components/atoms/themed-text";
import { ThemedView } from "@/components/atoms/themed-view";
import { Spacing } from "@/constants/theme";
import { getCover } from "@/features/books/repository";
import type { Livro } from "@/types/book";
import { formatPrice } from "@/utils/format-price";

const COVER_WIDTH = 64;
const COVER_HEIGHT = 88;

type Props = {
  livro: Livro;
  onRemover: () => void;
};

// Card de um livro no carrinho: capa à esquerda; título, autor, preço e "Remover" à direita.
export function CartItem({ livro, onRemover }: Props) {
  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <BookCover
        titulo={livro.titulo}
        corIndice={livro.id}
        source={getCover(livro)}
        width={COVER_WIDTH}
        height={COVER_HEIGHT}
      />
      <View style={styles.info}>
        <ThemedText type="smallBold" numberOfLines={2}>
          {livro.titulo}
        </ThemedText>
        <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
          {livro.autor}
        </ThemedText>
        <View style={styles.rodape}>
          <ThemedText type="smallBold">{formatPrice(livro.preco)}</ThemedText>
          <Pressable
            onPress={onRemover}
            accessibilityRole="button"
            accessibilityLabel={`Remover ${livro.titulo} do carrinho`}
            hitSlop={Spacing.two}
            style={({ pressed }) => [styles.remover, pressed && styles.pressed]}
          >
            <ThemedIcon icon={Trash} size="medium" color="textSecondary" />
            <ThemedText type="small" themeColor="textSecondary">
              Remover
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  info: {
    flex: 1,
    gap: Spacing.one,
  },
  rodape: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  remover: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.one,
  },
  pressed: {
    opacity: 0.7,
  },
});
