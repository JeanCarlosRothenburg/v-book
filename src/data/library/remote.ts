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
    // book_id é único na tabela: um livro que já está na estante é ignorado,
    // em vez de fazer a compra inteira falhar por chave duplicada.
    const { error } = await supabase
      .from('library')
      .upsert(
        bookIds.map((bookId) => ({ book_id: bookId })),
        { onConflict: 'book_id', ignoreDuplicates: true },
      );
    if (error) throw error;
  }
}
