const formatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** 49.9 -> 'R$ 49,90'; null (livro sem preço no banco) -> 'Sem preço' */
export function formatPrice(valor: number | null): string {
  return valor === null ? "Sem preço" : formatter.format(valor);
}
