import { getLocalDb } from '@/lib/sqlite';
import { BookPage } from '@/types/book';
import { ReaderRepository } from './reader-repository';

export class LocalReaderRepository implements ReaderRepository {
  async getPages(bookId: string): Promise<BookPage[]> {
    const localDb = await getLocalDb();
    return localDb.getAllAsync<BookPage>(
      'SELECT number, content FROM book_page WHERE book_id = ? ORDER BY number',
      bookId,
    );
  }

  async savePages(bookId: string, pages: BookPage[]): Promise<void> {
    const localDb = await getLocalDb();
    await localDb.withTransactionAsync(async () => {
      for (const page of pages) {
        await localDb.runAsync(
          'INSERT OR REPLACE INTO book_page (book_id, number, content) VALUES (?, ?, ?)',
          bookId,
          page.number,
          page.content,
        );
      }
    });
  }

  async getProgress(bookId: string): Promise<number> {
    const localDb = await getLocalDb();
    const row = await localDb.getFirstAsync<{ page: number }>(
      'SELECT page FROM reading_progress WHERE book_id = ?',
      bookId,
    );
    return row?.page ?? 0;
  }

  async saveProgess(bookId: string, page: number): Promise<void> {
    const localDb = await getLocalDb();
    await localDb.runAsync(
      'INSERT OR REPLACE INTO reading_progress (book_id, page) VALUES (?, ?)',
      bookId,
      page,
    );
  }
}
