import { LibraryRepository } from './library-repository';
import { RemoteLibraryRepository } from './remote';

export const libraryRepository: LibraryRepository =
  new RemoteLibraryRepository();
