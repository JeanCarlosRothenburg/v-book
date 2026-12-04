import type { ImageSource } from 'expo-image';

import { Tables } from './database.types';

// Modelo de livro compartilhado entre as features (home, library...).
// Os nomes dos campos seguem o contrato com o back descrito no README.
export type Livro = {
  id: number;
  titulo: string;
  autor: string;
  genero: string;
  paginas: number;
  preco: number; // em reais, ex.: 49.9
  status?: 'lendo' | 'lido'; // sem status = ainda não leu
  paginaAtual?: number; // só para livros 'lendo'
  nota?: number; // 1 a 5, só para livros 'lido'
  dataLeitura?: string; // AAAA-MM-DD (data em que terminou de ler), só para 'lido'
  novidade?: boolean; // aparece na seção "Novidades" da tela inicial
  original?: boolean; // aparece na seção "Originais" da tela inicial
  favorito?: boolean; // marcado como favorito (filtro "Favoritos" da Estante)
  capa?: ImageSource; // imagem da capa; se vier vazia usa a provisória de features/books/repository/local/covers.ts
};

export type Book = Tables<'book'> & {
  author: Pick<Tables<'author'>, 'name'> | null;
  cover_url: string | null;
};

export type BookPage = Pick<Tables<'book_page'>, 'number' | 'content'>;
