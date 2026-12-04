// Dados FICTÍCIOS só para teste do front.
// Quando o banco do Jean ficar pronto, o repository `remote` passa a buscar o usuário
// na API (GET /usuario) e este arquivo deixa de ser usado.

import type { Usuario } from "@/types/user";

const CURRENT_USER: Usuario = {
  id: 1,
  nome: "Ana Souza",
  email: "ana.souza@example.com",
};

/** Usuário logado. */
export function getCurrentUser(): Usuario {
  return CURRENT_USER;
}
