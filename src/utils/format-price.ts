const formatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** 49.9 -> 'R$ 49,90' */
export function formatPrice(valor: number): string {
  return formatter.format(valor);
}
