import { CartItem } from '@/types/cart';

export interface CartRepository {
  list(): Promise<CartItem[]>;
  has(bookId: string): Promise<boolean>;
  add(bookId: string): Promise<void>;
  remove(bookId: string): Promise<void>;
  removeMany(bookIds: string[]): Promise<void>;
}
