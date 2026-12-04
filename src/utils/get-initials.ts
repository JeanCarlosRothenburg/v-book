/** 'Ana Souza' -> 'AS'; 'Érica' -> 'É'; '' -> '?' */
export function getInitials(nome: string): string {
  const palavras = nome.trim().split(/\s+/).filter(Boolean);
  if (palavras.length === 0) return "?";

  const primeira = palavras[0].charAt(0);
  const ultima = palavras.length > 1 ? palavras[palavras.length - 1].charAt(0) : "";
  return (primeira + ultima).toUpperCase();
}
