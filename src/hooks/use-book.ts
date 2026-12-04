import { bookRepository } from '@/data/book';
import { Book } from '@/types/book';
import { useEffect, useState } from 'react';

export function useBook(id: string) {
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setError(null);

    bookRepository
      .getById(id)
      .then((data) => {
        if (!ignore) setBook(data);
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
  }, [id]);
  return { book, isLoading, error };
}
