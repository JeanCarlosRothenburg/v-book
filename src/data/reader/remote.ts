import { supabase } from '@/lib/supabase';
import { BookPage } from '@/types/book';
import { ReaderRepository } from './reader-repository';

export class RemoteReaderRepository implements ReaderRepository {
  async getPages(bookId: string): Promise<BookPage[]> {
    const { data, error } = await supabase
      .from('book_page')
      .select('number, content')
      .eq('book_id', bookId)
      .order('number');

    if (error) throw error;
    return data;
  }
}
