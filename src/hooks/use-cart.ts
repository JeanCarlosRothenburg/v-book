import { cartRepository } from '@/data/cart';
import { libraryRepository } from '@/data/library';
import { CartItem } from '@/types/cart';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useFocusEffect(
    useCallback(() => {
      let ignore = false;
      setError(null);

      cartRepository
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

  // Livro sem preço no banco (price null) entra no total como zero.
  const total = items.reduce((sum, item) => sum + (item.book.price ?? 0), 0);

  async function remove(bookId: string) {
    await cartRepository.remove(bookId);
    setItems((current) => current.filter((item) => item.book_id !== bookId));
  }

  async function checkout() {
    const bookIds = items.map((item) => item.book_id);
    await libraryRepository.add(bookIds);
    await cartRepository.removeMany(bookIds);
    setItems([]);
  }

  return { items, total, isLoading, error, remove, checkout };
}
