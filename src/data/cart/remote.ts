import { getCoverUrl } from '@/data/book/remote';
import { supabase } from '@/lib/supabase';
import { CartItem } from '@/types/cart';
import { CartRepository } from './cart-repository';

export class RemoteCartRepository implements CartRepository {
  async list(): Promise<CartItem[]> {
    const { data, error } = await supabase
      .from('cart')
      .select('*, book(*, author(name))');
    if (error) throw error;
    return data.map((item) => ({
      ...item,
      book: { ...item.book, cover_url: getCoverUrl(item.book.cover_path) },
    }));
  }

  async has(bookId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from('cart')
      .select('id')
      .eq('book_id', bookId)
      .maybeSingle();
    if (error) throw error;
    return data !== null;
  }

  async add(bookId: string): Promise<void> {
    const { error } = await supabase.from('cart').insert({ book_id: bookId });
    if (error) throw error;
  }

  async remove(bookId: string): Promise<void> {
    const { error } = await supabase
      .from('cart')
      .delete()
      .eq('book_id', bookId);
    if (error) throw error;
  }

  async removeMany(bookIds: string[]): Promise<void> {
    const { error } = await supabase
      .from('cart')
      .delete()
      .in('book_id', bookIds);
    if (error) throw error;
  }
}
