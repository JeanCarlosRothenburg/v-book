// Dados FICTÍCIOS só para teste do front.
// Ainda não existe a tela de detalhes do livro (que vai colocar livros no carrinho),
// então o carrinho começa com estes livros. Quando o back ficar pronto, o repository
// `remote` passa a buscar o carrinho na API (GET /carrinho).

import { BOOKS } from "@/features/books/repository";
import type { Livro } from "@/types/book";

// Livros que começam no carrinho, nesta ordem.
const INITIAL_CART_IDS = [6, 18, 26];

/** Livros que já estão no carrinho quando o app abre. */
export function listInitialCart(): Livro[] {
  return INITIAL_CART_IDS.map((id) => BOOKS.find((book) => book.id === id)).filter(
    (book): book is Livro => book !== undefined,
  );
}
