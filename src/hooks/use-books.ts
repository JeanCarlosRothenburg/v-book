import { bookRepository } from '@/data/book';
import { Book } from '@/types/book';
import { useEffect, useState } from 'react';

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    bookRepository.getAll().then(setBooks).catch(console.error);
  }, []);
  return books;
}
