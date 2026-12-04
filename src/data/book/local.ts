import { Book } from '@/types/book';
import { BookRepository } from './book-repository';

export class LocalBookRepository implements BookRepository {
  async getById(id: string): Promise<Book | null> {
    return null;
  }

  async getAll(): Promise<Book[]> {
    return [];
  }
}
