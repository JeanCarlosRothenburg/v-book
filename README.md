## Requisitos funcionais

| ID   | Requisito                                                                  | Tela                                                     |
| ---- | -------------------------------------------------------------------------- | -------------------------------------------------------- |
| RF01 | Listar os livros da loja, agrupados por gênero.                            | Início                                                   |
| RF02 | Exibir os detalhes de um livro (capa, autor, sinopse, gênero e preço).     | Detalhes do livro                                        |
| RF03 | Adicionar e remover livros do carrinho.                                    | Detalhes do livro (adicionar e remover), Carrinho (remover) |
| RF04 | Exibir os livros do carrinho e o valor total.                              | Carrinho                                                 |
| RF05 | Finalizar a compra, passando os livros do carrinho para a estante.         | Finalizar compra                                         |
| RF06 | Listar na estante os livros adquiridos, com busca por título ou autor.     | Estante                                                  |
| RF07 | Abrir um livro adquirido no leitor.                                        | Estante e Leitor                                         |
| RF08 | Guardar no aparelho o conteúdo do livro em leitura, para leitura offline.  | Leitor                                                   |
| RF09 | Exibir o perfil do usuário.                                                | Perfil                                                   |
| RF10 | Reabrir o livro na página em que o usuário parou a leitura.                | Leitor                                                   |
| RF11 | Compartilhar o link de um livro.                                           | Detalhes do livro                                        |

## Regras de negócio — Telas do app

> Os livros, o carrinho e a estante vêm do Supabase (tabelas em [Dados](#dados-supabase-e-aparelho)). O conteúdo do livro em leitura também fica guardado no aparelho (SQLite). O usuário e o resumo de leitura do Perfil ainda são dados de teste.

### Livro
Tabela `book` no Supabase: `id`, `title`, `subtitle` (opcional), `description` (sinopse), `edition`, `gender`, `isbn`, `price` (em reais, ex.: `49.9`; o app mostra R$ 49,90; vazio aparece como "Sem preço" e conta zero no total), `status`, `cover_path` e `author_id` (o nome do autor fica na tabela `author`).

| Campo | Valores |
|---|---|
| `gender` | `TERROR`, `FANTASIA`, `FICCAO`, `ROMANCE`, `HISTÓRIA` ou `POLITICA`; o nome mostrado na tela fica em `src/constants/book.ts` |
| `status` | `DISPONIVEL`, `COMPRADO`, `BAIXADO` ou `INDISPONIVEL` (o app ainda não usa) |
| `cover_path` | arquivo da capa no bucket `book_cover` do Storage. Se vier vazio, o app mostra um quadrado colorido com o título |

### Tela inicial
- Uma seção por gênero (Terror, Fantasia, Ficção, Romance, História e Política), cada uma com um título e uma fileira de livros que rola para o lado, em ordem de título.
- Seções sem livros não aparecem.
- Cada livro aparece com a capa, o título e o autor. Tocar no livro abre os detalhes.
- No topo ficam o título "Início" e os ícones de engrenagem (configurações) e sino (notificações); as telas dessas ações ainda não existem (handlers em `src/app/(tabs)/index.tsx`).

### Tela Detalhes do livro
- Abre ao tocar num livro da tela inicial (rota `/book/[id]`).
- Mostra capa, título, subtítulo, autor, gênero, ISBN, edição e sinopse. No rodapé ficam o preço e o botão **Adicionar ao carrinho**, que vira **Remover livro do carrinho** quando o livro já está no carrinho.
- No topo: **Voltar**, **Compartilhar** (envia o título e o link do livro) e **Favoritar** (ainda não faz nada).

### Tela Estante
- Lista os livros comprados (tabela `library`), cada um com título, capa, autor e gênero. Tocar no livro abre o leitor.
- Busca por título ou autor (ignora maiúsculas e acentos), logo abaixo do título da tela.
- Mostra a quantidade de livros encontrados e a mensagem "Nenhum livro encontrado." quando nada bate com a busca.

### Tela Leitor
- Abre pela Estante (rota `/reader/[id]`). Mostra uma página por vez, passando para o lado, com "N de M" embaixo.
- Na primeira vez, busca as páginas no Supabase (tabela `book_page`) e guarda uma cópia no aparelho; depois lê do aparelho, mesmo sem internet.
- Guarda a página em que o usuário parou e reabre o livro nela.

### Barra do topo
- Título da tela à esquerda; engrenagem (configurações), sino (notificações) e um círculo com as iniciais do usuário à direita.
- O círculo com as iniciais abre a tela Perfil. Aparece na Loja, no Carrinho e na Biblioteca.

### Tela Carrinho
- Os livros são digitais: cada livro entra uma vez no carrinho, sem quantidade. Os livros entram pela tela de detalhes.
- Mostra a quantidade de livros e, para cada um, capa, título, autor, preço e o botão **Remover**.
- Embaixo ficam o **Total** (soma dos preços) e o botão **Finalizar compra**.
- Carrinho vazio: mensagem "Seu carrinho está vazio." e botão **Ver a Loja**.
- O carrinho fica no Supabase (tabela `cart`) e é lido de novo sempre que a tela volta a aparecer. Enquanto carrega, aparece um indicador de carregamento; se a leitura falhar, uma mensagem de erro.

### Tela Finalizar compra
- Abre pelo botão **Finalizar compra** do Carrinho. Mostra o resumo do pedido (título, autor e preço de cada livro) e o total.
- Ainda não há forma de pagamento. **Confirmar compra** passa os livros para a Estante (tabela `library`), tira os livros do carrinho e mostra "Compra concluída", com o botão **Voltar para a Loja**.
- Enquanto a compra é gravada, o botão mostra "Confirmando…" e não aceita outro toque. Se a gravação falhar, aparece a mensagem "Não foi possível concluir a compra. Confira a conexão e tente de novo." e o botão volta a funcionar.

### Tela Perfil
- Abre pelo círculo com as iniciais na barra do topo.
- Mostra as iniciais, o nome e o e-mail do usuário e o resumo de leitura: livros **lidos**, **páginas** lidas, **nota média** e livros que está **lendo**.
- O usuário e o resumo ainda são dados de teste (`src/features/user/repository` e `src/features/library/repository`); a tabela `user` do Supabase ainda não é usada.
- **Configurações**, **Notificações** e **Sair** ainda não fazem nada (handlers em `src/app/profile.tsx`).

### Dados (Supabase e aparelho)

| Onde | Tabela | Para que serve |
|---|---|---|
| Supabase | `book` e `author` | livros da loja e autores |
| Supabase | `book_page` | conteúdo de cada livro, página por página |
| Supabase | `cart` | livros no carrinho |
| Supabase | `library` | livros comprados (Estante) |
| Supabase | `user` | usuário (ainda não usada pelo app) |
| Aparelho (SQLite) | `book_page` | cópia das páginas, para leitura offline |
| Aparelho (SQLite) | `reading_progress` | página em que o usuário parou em cada livro |

- As telas usam hooks (`src/hooks`), e os hooks usam repositórios (`src/data/<assunto>`): `remote.ts` fala com o Supabase e `local.ts` com o SQLite.
- `cart` e `library` ainda não guardam o usuário: enquanto não houver login, todo mundo que usa o mesmo projeto do Supabase vê o mesmo carrinho e a mesma estante.
- Os livros de exemplo estão em `supabase/seed.sql`.
- Na web, o SQLite roda em WebAssembly: o `metro.config.js` libera os arquivos `.wasm` e manda os cabeçalhos COOP/COEP que o navegador exige. Um servidor de produção para a web precisa mandar os mesmos cabeçalhos.

## Observações - Jean:

- Toda vez que o banco for alterado no Supabase o `@types/database.types.ts`deve ser recriado para refletir a nova estrutura do banco
- Para configurar o Supabase no projeto é necessário criar um arquivo de variáveis de ambiente local (`.env`) com a seguinte estrutura

```
// URL pública do projeto
EXPO_PUBLIC_SUPABASE_URL=
// Chave pública da API
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```
