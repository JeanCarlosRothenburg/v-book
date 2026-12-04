import { LibraryItem } from '@/types/library';

export interface LibraryRepository {
  list(): Promise<LibraryItem[]>;
  add(bookIds: string[]): Promise<void>;
}
