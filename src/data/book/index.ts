import { BookRepository } from './book-repository';
import { LocalBookRepository } from './local';
import { RemoteBookRepository } from './remote';
const local = new LocalBookRepository();
const remote = new RemoteBookRepository();

export const bookRepository: BookRepository = {
  async getById(id) {
    return await /**local.getById(id)) ??*/ remote.getById(id);
  },
  async getAll() {
    return await remote.getAll();
  },
};
