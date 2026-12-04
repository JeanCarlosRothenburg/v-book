import { libraryRepository } from '@/data/library';
import { LibraryItem } from '@/types/library';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

export function useLibrary() {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useFocusEffect(
    useCallback(() => {
      let ignore = false;
      setError(null);

      libraryRepository
        .list()
        .then((data) => {
          if (!ignore) setItems(data);
        })
        .catch((err) => {
          if (!ignore) setError(err);
        })
        .finally(() => {
          if (!ignore) setIsLoading(false);
        });

      return () => {
        ignore = true;
      };
    }, []),
  );

  return { items, isLoading, error };
}
