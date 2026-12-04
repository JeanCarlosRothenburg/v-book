import { BookPage } from '@/types/book';

export interface ReaderRepository {
  getPages(bookId: string): Promise<BookPage[]>;
}
