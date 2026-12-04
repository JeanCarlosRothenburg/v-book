import { Book } from './book';
import { Tables } from './database.types';

export type CartItem = Tables<'cart'> & {
  book: Book;
};
