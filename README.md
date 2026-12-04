## Requisitos funcionais

| ID   | Requisito                                                                  |
| ---- | -------------------------------------------------------------------------- |
| RF01 | Listar os livros da loja, agrupados por gênero.                            |
| RF02 | Exibir os detalhes de um livro (capa, autor, sinopse, gênero e preço).     |
| RF03 | Adicionar e remover livros do carrinho.                                    |
| RF04 | Exibir os livros do carrinho e o valor total.                              |
| RF05 | Finalizar a compra, passando os livros do carrinho para a estante.         |
| RF06 | Listar na estante os livros adquiridos, com busca por título ou autor.     |
| RF07 | Abrir um livro adquirido no leitor.                                        |
| RF08 | Guardar no aparelho o conteúdo do livro em leitura, para leitura offline. |
| RF09 | Exibir o perfil do usuário.                                                |

## Regras de negócio — Telas do app

> Por enquanto o front usa dados de teste (`src/features/books/repository/local/books-data.ts`). Abaixo está o que o back/banco precisa fornecer.

### Livro
Cada livro tem: `id`, `titulo`, `autor`, `genero`, `paginas` e `preco` (em reais, ex.: `49.9`; o front mostra como R$ 49,90). Campos opcionais:

| Campo | Para que serve |
|---|---|
| `status` | `lendo`, `lido` ou vazio (ainda não leu) |
| `paginaAtual` | só quando `lendo` (0 até `paginas`) |
| `nota` (1 a 5) e `dataLeitura` (AAAA-MM-DD) | só quando `lido` |
| `novidade` | `true` = aparece na seção "Novidades" |
| `original` | `true` = aparece na seção "Originais" |
| `favorito` | `true` = aparece no filtro "Favoritos" da Estante |
| `capa` | imagem da capa (URL). Se vier vazia, o front usa a capa provisória de `src/features/books/repository/local/covers.ts` |

Um livro só pode ter um status por vez. Ao terminar de ler, passa de `lendo` para `lido` e ganha nota e data de leitura.

### Tela inicial
- Mostra seções em sequência, cada uma com um título e uma fileira de livros (capas) que rola para o lado: **Novidades**, **Originais** e uma seção por gênero (Ficção, História, Fantasia, Romance, Tecnologia, Desenvolvimento pessoal).
- Novidades = livros com `novidade = true`. Originais = livros com `original = true`. Cada seção de gênero mostra os livros com aquele `genero`.
- Seções sem livros não aparecem.
- Cada livro aparece como a imagem da capa, e o autor embaixo.
- No topo ficam o título "Início" e os ícones de engrenagem (configurações) e sino (notificações); as telas dessas ações ainda não existem (handlers em `src/app/(tabs)/index.tsx`).

### Tela Estante (antiga "Consultas")
- Lista os livros da estante, com título, **capa logo abaixo do título**, autor, gênero e a situação de leitura (lido: nota, páginas e data; lendo: página atual; não lido).
- Busca por título ou autor (ignora maiúsculas e acentos), logo abaixo do título da tela.
- Filtros logo abaixo da busca (um por vez): **Marcar tudo** (todos os livros), **Lendo** (`status = lendo`), **Favoritos** (`favorito = true`) e **Não lido** (sem `status`).
- Ordem: lendo, depois lidos (mais recente primeiro) e por fim não lidos (por título).
- Mostra a quantidade de livros encontrados e a mensagem "Nenhum livro encontrado" quando nada bate com a busca/filtro.

### Barra do topo
- Título da tela à esquerda; engrenagem (configurações), sino (notificações) e um círculo com as iniciais do usuário à direita.
- O círculo com as iniciais abre a tela Perfil. Aparece na Loja, no Carrinho e na Biblioteca.

### Tela Carrinho
- Os livros são digitais: cada livro entra uma vez no carrinho, sem quantidade.
- Mostra a quantidade de livros e, para cada um, capa, título, autor, preço e o botão **Remover**.
- Embaixo ficam o **Total** (soma dos preços) e o botão **Finalizar compra**.
- Carrinho vazio: mensagem "Seu carrinho está vazio." e botão **Ver a Loja**.
- Por enquanto o carrinho começa com livros de teste (`src/features/cart/repository/local/cart-repository.ts`) e ainda não há como adicionar livros: isso vai ficar na tela de detalhes do livro, que ainda não existe. O carrinho fica só na memória (recarregar o app volta ao carrinho de teste).

### Tela Finalizar compra
- Abre pelo botão **Finalizar compra** do Carrinho. Mostra o resumo do pedido (título, autor e preço de cada livro) e o total.
- Ainda não há forma de pagamento. **Confirmar compra** esvazia o carrinho e mostra "Compra concluída", com o botão **Voltar para a Loja**.
- A compra não muda a Biblioteca (ainda não existe a ideia de "livro comprado").

### Tela Perfil
- Abre pelo círculo com as iniciais na barra do topo.
- Mostra as iniciais, o nome e o e-mail do usuário e o resumo de leitura: livros **lidos**, **páginas** lidas, **nota média** e livros que está **lendo**.
- **Configurações**, **Notificações** e **Sair** ainda não fazem nada (handlers em `src/app/profile.tsx`).

### O que o back precisa oferecer
- `GET /livros?novidade=true` — livros da seção Novidades.
- `GET /livros?original=true` — livros da seção Originais.
- `GET /livros?genero=Ficção` — livros de um gênero (uma chamada por seção).
- `GET /livros?status=lido&busca=texto` — livros lidos, já ordenados por `dataLeitura` decrescente, com filtro opcional por título/autor.
- `GET /livros?busca=texto&favorito=true` — livros da Estante; `status` (`lendo`/`lido`) e `favorito` são filtros opcionais, e "Não lido" = livros sem `status`.
- `GET /livros?status=lendo` — livros em andamento.
- `GET /carrinho` — livros que estão no carrinho do usuário (com `preco`).
- `POST /carrinho` — coloca um livro no carrinho (corpo `{ livroId }`); se ele já estiver lá, não duplica.
- `DELETE /carrinho/:livroId` — tira um livro do carrinho.
- `POST /pedidos` — cria o pedido com os livros do carrinho e esvazia o carrinho (sem pagamento por enquanto).
- `GET /usuario` — usuário logado: `id`, `nome` e `email`.

## Observações - Jean:

- Toda vez que o banco for alterado no Supabase o `@types/database.types.ts`deve ser recriado para refletir a nova estrutura do banco
- Para configurar o Supabase no projeto é necessário criar um arquivo de variáveis de ambiente local (`.env`) com a seguinte estrutura

```
// URL pública do projeto
EXPO_PUBLIC_SUPABASE_URL=
// Chave pública da API
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```
