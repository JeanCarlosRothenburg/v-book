import { supabase } from '@/lib/supabase';
import { Book } from '@/types/book';
import { BookRepository } from './book-repository';

export function getCoverUrl(coverPath: string | null) {
  return coverPath
    ? supabase.storage.from('book_cover').getPublicUrl(coverPath).data.publicUrl
    : null;
}

export class RemoteBookRepository implements BookRepository {
  async getById(id: string): Promise<Book | null> {
    const { data, error } = await supabase
      .from('book')
      .select('*, author(name)')
      .eq('id', id)
      .single();
    if (error) throw error;
    return { ...data, cover_url: getCoverUrl(data.cover_path) };
  }

  async getAll(): Promise<Book[]> {
    const { data, error } = await supabase
      .from('book')
      .select('*, author(name)')
      .order('title');
    if (error) throw error;
    return data.map((book) => ({
      ...book,
      cover_url: getCoverUrl(book.cover_path),
    }));
  }
}
