import { Book } from './book';
import { Tables } from './database.types';

export type LibraryItem = Tables<'library'> & {
  book: Book;
};
