import { readerRepository } from '@/data/reader';
import { BookPage } from '@/types/book';
import { useEffect, useState } from 'react';

export function useReader(bookId: string) {
  const [pages, setPages] = useState<BookPage[]>([]);
  const [initialPage, setInitialPage] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setError(null);
    Promise.all([
      readerRepository.getPages(bookId),
      readerRepository.getProgress(bookId),
    ])
      .then(([data, page]) => {
        if (ignore) return;
        setPages(data);
        setInitialPage(page);
      })
      .catch((error) => {
        if (!ignore) setError(error);
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [bookId]);

  function savePage(page: number) {
    readerRepository.saveProgress(bookId, page);
  }

  return { pages, initialPage, savePage, isLoading, error };
}
