import { BookCover } from '@/components/atoms/book-cover';
import { Button } from '@/components/atoms/button';
import { ThemedText } from '@/components/atoms/themed-text';
import BackButton from '@/components/molecules/back-button';
import FavoriteButton from '@/components/molecules/favorite-button';
import ShareButton from '@/components/molecules/share-button';
import ErrorState from '@/components/organisms/error-state';
import LoadingState from '@/components/organisms/loading-state';
import { BookGenderLabels } from '@/constants/book';
import { Fonts, Spacing } from '@/constants/theme';
import { useBook } from '@/hooks/use-book';
import { useBookInCart } from '@/hooks/use-book-in-cart';
import { useTheme } from '@/hooks/use-theme';
import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function BookDetail() {
  const barActionsSize = 'medium';
  const { id } = useLocalSearchParams<{ id: string }>();
  const { book, isLoading, error } = useBook(id);
  const { inCart, add, remove } = useBookInCart(id);
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  if (isLoading) return <LoadingState />;
  if (error || !book) return <ErrorState />;

  const infos = [
    { label: 'Gênero', value: BookGenderLabels[book.gender] },
    { label: 'ISBN', value: book.isbn },
    { label: 'Edição', value: book.edition ? `${book.edition}ª` : '—' },
  ];

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: theme.background,
          paddingTop: insets.top + Spacing.two,
          paddingBottom: insets.bottom + Spacing.two,
        },
      ]}
    >
      <View style={styles.actionBar}>
        <BackButton size={barActionsSize} />
        <View style={styles.actions}>
          <ShareButton book={book} size={barActionsSize} />
          <FavoriteButton book={book} size={barActionsSize} />
        </View>
      </View>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <BookCover
          titulo={book.title}
          source={book.cover_url ? { uri: book.cover_url } : undefined}
          width={250}
          height={400}
        />
        <ThemedText type="subtitle" style={styles.title}>
          {book.title}
        </ThemedText>
        {book.subtitle ? (
          <ThemedText themeColor="textSecondary" style={styles.centered}>
            {book.subtitle}
          </ThemedText>
        ) : null}
        {book.author ? (
          <ThemedText type="small" themeColor="textSecondary">
            {book.author.name}
          </ThemedText>
        ) : null}
        <View style={[styles.infos, { borderColor: theme.border }]}>
          {infos.map(({ label, value }) => (
            <View key={label} style={styles.info}>
              <ThemedText type="xSmall" themeColor="textSecondary">
                {label}
              </ThemedText>
              <ThemedText type="smallBold">{value}</ThemedText>
            </View>
          ))}
        </View>
        <ThemedText type="smallBold" style={styles.synopsisTitle}>
          Sinopse
        </ThemedText>
        <ThemedText>{book.description}</ThemedText>
      </ScrollView>
      <View style={styles.footer}>
        <View>
          <ThemedText type="xSmall" themeColor="textSecondary">
            E-book
          </ThemedText>
          <ThemedText type="smallBold">
            {book.price.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </ThemedText>
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            rotulo={
              inCart ? 'Remover livro do carrinho' : 'Adicionar ao carrinho'
            }
            onPress={inCart ? remove : add}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: Spacing.five,
    rowGap: Spacing.three,
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    columnGap: Spacing.three,
  },
  content: {
    alignItems: 'center',
    paddingBottom: Spacing.three,
  },
  title: {
    marginTop: Spacing.three,
    fontFamily: Fonts.serif,
    textAlign: 'center',
  },
  centered: {
    textAlign: 'center',
  },
  infos: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    marginTop: Spacing.four,
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  info: {
    flex: 1,
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: Spacing.three,
  },
  buttonWrapper: {
    flex: 1,
  },
  synopsisTitle: {
    alignSelf: 'flex-start',
    marginTop: Spacing.four,
    marginBottom: Spacing.two,
  },
});
