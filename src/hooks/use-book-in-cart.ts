import { cartRepository } from '@/data/cart';
import { useEffect, useState } from 'react';

export function useBookInCart(bookId: string) {
  const [inCart, setInCart] = useState(false);

  useEffect(() => {
    cartRepository.has(bookId).then(setInCart).catch(console.error);
  }, [bookId]);

  async function add() {
    await cartRepository.add(bookId);
    setInCart(true);
  }

  async function remove() {
    await cartRepository.remove(bookId);
    setInCart(false);
  }

  return { inCart, add, remove };
}
