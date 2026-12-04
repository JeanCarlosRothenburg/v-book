import { Book } from '@/types/book';

export interface BookRepository {
  getById(id: string): Promise<Book | null>;
  getAll(): Promise<Book[]>;
}
