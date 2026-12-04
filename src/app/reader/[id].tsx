import { ThemedText } from '@/components/atoms/themed-text';
import BackButton from '@/components/molecules/back-button';
import ErrorState from '@/components/organisms/error-state';
import LoadingState from '@/components/organisms/loading-state';
import { Spacing } from '@/constants/theme';
import { useReader } from '@/hooks/use-reader';
import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';

export default function Reader() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const { pages, initialPage, savePage, isLoading, error } = useReader(id);
  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState />;

  return (
    <View style={styles.screen}>
      <BackButton />
      <FlatList
        data={pages}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(page) => String(page.number)}
        initialScrollIndex={initialPage}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        onMomentumScrollEnd={(event) =>
          savePage(Math.round(event.nativeEvent.contentOffset.x / width))
        }
        renderItem={({ item }) => (
          <View style={[styles.page, { width }]}>
            <ThemedText>{item.content}</ThemedText>
            <ThemedText>
              {item.number} de {pages.length}
            </ThemedText>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  page: { padding: Spacing.four, justifyContent: 'space-between' },
});
