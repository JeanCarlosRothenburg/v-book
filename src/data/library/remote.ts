import { getCoverUrl } from '@/data/book/remote';
import { supabase } from '@/lib/supabase';
import { LibraryItem } from '@/types/library';
import { LibraryRepository } from './library-repository';

export class RemoteLibraryRepository implements LibraryRepository {
  async list(): Promise<LibraryItem[]> {
    const { data, error } = await supabase
      .from('library')
      .select('*, book(*, author(name))');
    if (error) throw error;
    return data.map((item) => ({
      ...item,
      book: { ...item.book, cover_url: getCoverUrl(item.book.cover_path) },
    }));
  }

  async add(bookIds: string[]): Promise<void> {
    const { error } = await supabase
      .from('library')
      .insert(bookIds.map((bookId) => ({ book_id: bookId })));
    if (error) throw error;
  }
}
