# AV2 de PSW — AdotaPet

Repositório: `Vinicius-D-Lima/Adota-Pet`, branch `main`, commit `842926c3`.

A nota do produto é a do grupo. Quem não tem commit em código da aplicação de 07/10 até 08/12 às 18:30 recebe 60% dessa nota.

| Aluno | Nota |
| --- | ---: |
| Igor Pereira Affonso | 88 |
| Lucas Ferreira de Paula | 88 |
| Marcos Vinicius Silvestre de Lima | 88 |

## Nota do produto: 88/100

| Bloco | Pontos | Máximo |
| --- | ---: | ---: |
| API e persistência | 23 | 25 |
| Validação | 15 | 15 |
| JWT | 30 | 30 |
| Acesso ao dado | 20 | 30 |

## Pontos e arquivos

| Item | Arquivo | O que foi visto | Pontos |
| --- | --- | --- | ---: |
| Express com as rotas do app | `apps/api/src/routes/` | Pets, solicitações, chat, perfil, organizações, prontuário, arquivos. A foto de acompanhamento não abre pelo front | 6/8 |
| Dado sobrevive ao reinício | `apps/api/prisma/` | Prisma com PostgreSQL e migrações | 12/12 |
| Front chama a API | `apps/web/src/lib/api.ts` | Chamadas em `/api` com o token | 5/5 |
| Zod no front | `apps/web/src/pages/`, `packages/shared/` | Login, cadastro, pet e demais formulários | 5/5 |
| Zod no back | `apps/api/src/validate.ts`, `packages/shared/` | Mesmos schemas compartilhados | 7/7 |
| Erro na resposta | `apps/api/src/http.ts` | 400 com lista de campos | 3/3 |
| Login e registro | `routes/auth.ts`, `LoginPage.tsx`, `CreateAccountPage.tsx` | Tela e rota | 8/8 |
| Senha com hash | `auth.ts` | Argon2id | 6/6 |
| Token, reenvio e sair | `auth.ts` (`jose`), `lib/session.ts` | Token de 15 min em memória; sair revoga a sessão | 8/8 |
| Renovação | `routes/auth.ts`, `lib/api.ts` | `POST /auth/refresh` com cookie rotativo | 8/8 |
| Dono vem do token, lista filtrada | `ability.ts`, `routes/` | Nos caminhos usados pelo app | 10/10 |
| Sem token, 401 | `routes/index.ts` | Contornável mudando maiúsculas do caminho | 0/5 |
| Recurso alheio | `routes/index.ts`, `context.ts` | 403/404 com token; contornável sem token | 5/10 |
| Tela por perfil | `apps/web/src/App.tsx`, `OrganizacaoGuard.tsx` | Adotante e instituição com telas próprias | 5/5 |

## O que foi executado

PostgreSQL 16 em Docker, `npm run db:deploy` (todas as migrações aplicadas), `npm run db:seed`, API e Vite em Node 20 (o projeto declara imagem Node 22), armazenamento S3 local com `s3rver`. Cadastrados dois adotantes e duas organizações.

| Execução | Resultado |
| --- | --- |
| Registro; e-mail repetido; dados inválidos | 201 com cookie de renovação; 409; 400 com campos |
| Login; senha errada | 200, token de 900 s; 401 |
| `POST /auth/refresh`; reuso do cookie antigo; após sair | 200 com cookie novo; 401; 401 |
| Recarregar a página logado; sair | sessão mantida; renovação passa a dar 401 |
| Cadastro pela tela de criar conta | conta criada e logada |
| Hash no banco | `$argon2id$` |
| Reinício da API e do banco | solicitações e pet continuam |
| Solicitação com `userId` e `status` forjados no corpo | ignorados |
| Adotante B na solicitação de A: ler, histórico, chat, enviar, cancelar | 403 |
| Adotante B na busca salva de A: alterar e apagar | 404 |
| Organização B no pet de A: editar, arquivar, galeria, foto | 403 |
| Organização B nas solicitações recebidas por A | lista vazia; 404; 403 |
| Sem token em `/api/me`, `/api/me/requests`, `/api/requests`, `/api/pets` | 401 |
| Sem token em `/api/ME/requests` com `X-Demo-User-Id` de outro usuário | **200**, solicitações dele |
| Sem token em `/api/Me/adopter-profile` | **200**, com CPF, telefone e endereço |
| Sem token, `PUT /api/Me/adopter-profile` | **200**, endereço alterado e confirmado com o login do dono |
| Sem token, sem cabeçalho, em `/api/ME/requests` | **200**, dados da conta `demo` |
| Sem token em `/api/Me/received-requests` com o id da organização | **200** |
| Foto: envio pela organização; arquivo que não é imagem | 201; 400 |
| Endereço que o front monta para a foto (`/api/files/...`) | 404; em `/files/...` direto na API, 200 |

## Observações

- Controle de acesso: `routes/index.ts` aplica `requireAuth` comparando o prefixo do caminho com diferença entre maiúsculas e minúsculas, mas o Express casa as rotas sem essa diferença. Quando o middleware não roda, `currentUser` em `context.ts` usa o cabeçalho `X-Demo-User-Id` ou a conta `demo`. É preciso saber o id da vítima, que as organizações recebem junto das solicitações.
- Foto de acompanhamento: `resolveApiUrl` em `lib/api.ts` acrescenta `/api` ao endereço `/files/...`, que a API serve fora de `/api`, e o proxy do Vite só encaminha `/api`. Conferido pela requisição ao endereço montado, não pela tela do acompanhamento.
- Duplo clique no cadastro de pet: com 80 ms entre os cliques, gerou registro duplicado em 1 de 6 tentativas. Acontece só se a resposta chega antes do segundo clique e a tela ainda não mudou.
- `POST /api/pets/:id/photos` grava no banco o endereço assinado, que vence em 60 s. O front não usa essa rota.
