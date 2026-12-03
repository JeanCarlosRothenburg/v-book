import { createContext, useContext, useState, type ReactNode } from "react";

import { addBook, getCartTotal, removeBook } from "@/features/cart/cart-rules";
import { listInitialCart } from "@/features/cart/repository";
import type { Livro } from "@/types/book";

type CartContextValue = {
  livros: Livro[];
  total: number; // em reais
  addToCart: (livro: Livro) => void; // não duplica: livro que já está no carrinho é ignorado
  removeFromCart: (livroId: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

// Carrinho compartilhado entre as telas (Carrinho, Finalizar compra e, no futuro,
// a tela de detalhes do livro). Fica só em memória: recarregar o app volta ao
// carrinho inicial de teste.
export function CartProvider({ children }: { children: ReactNode }) {
  const [livros, setLivros] = useState<Livro[]>(listInitialCart);

  const value: CartContextValue = {
    livros,
    total: getCartTotal(livros),
    addToCart: (livro) => setLivros((atual) => addBook(atual, livro)),
    removeFromCart: (livroId) => setLivros((atual) => removeBook(atual, livroId)),
    clearCart: () => setLivros([]),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Acesso ao carrinho. Só funciona dentro do CartProvider (montado em src/app/_layout.tsx). */
export function useCart(): CartContextValue {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart precisa estar dentro do CartProvider");
  }
  return cart;
}
