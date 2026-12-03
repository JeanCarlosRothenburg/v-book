// Regras do carrinho, sem React, para poderem ser usadas e conferidas em qualquer lugar.
// Livros digitais: cada livro entra uma vez, sem quantidade.

import type { Livro } from "@/types/book";

type ComPreco = Pick<Livro, "preco">;

/** Soma dos preços, arredondada em centavos (evita 89.80000000000001). */
export function getCartTotal(livros: ComPreco[]): number {
  const soma = livros.reduce((total, livro) => total + livro.preco, 0);
  return Math.round(soma * 100) / 100;
}

/** Adiciona o livro no fim; se ele já estiver no carrinho, não muda nada. */
export function addBook<T extends Pick<Livro, "id">>(livros: T[], livro: T): T[] {
  return livros.some((item) => item.id === livro.id) ? livros : [...livros, livro];
}

/** Tira o livro do carrinho pelo id. */
export function removeBook<T extends Pick<Livro, "id">>(livros: T[], livroId: number): T[] {
  return livros.filter((item) => item.id !== livroId);
}
