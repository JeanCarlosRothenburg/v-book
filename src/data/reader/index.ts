import { LocalReaderRepository } from './local';
import { RemoteReaderRepository } from './remote';

const local = new LocalReaderRepository();
const remote = new RemoteReaderRepository();

export const readerRepository = {
  async getPages(bookId: string) {
    const localPages = await local.getPages(bookId);
    if (localPages.length) return localPages;
    const remotePages = await remote.getPages(bookId);
    await local.savePages(bookId, remotePages);
    return remotePages;
  },
  getProgress: (bookId: string) => local.getProgress(bookId),
  saveProgress: (bookId: string, page: number) =>
    local.saveProgess(bookId, page),
};
