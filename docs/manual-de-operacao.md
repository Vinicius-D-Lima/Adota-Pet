# Manual de operação

Rotina para manter o AdotaPet em desenvolvimento e diagnóstico. O sistema pode usar a API real com PostgreSQL ou a API simulada, com capacidades diferentes.

## 1. Comandos principais

| Tarefa                             | Comando                                                   | Observação                                         |
| ---------------------------------- | --------------------------------------------------------- | -------------------------------------------------- |
| Subir tudo com Docker              | `docker compose up --build`                               | Postgres + API + frontend, com migrations e seed   |
| Acompanhar logs do compose         | `docker compose logs -f app`                              | API e frontend no mesmo container                  |
| Parar o compose (mantém dados)     | `docker compose down`                                     | O volume do banco permanece                        |
| Resetar o banco do compose         | `docker compose down -v && docker compose up`             | Apaga o volume e reaplica migrations/seed          |
| Frontend + API real                | `npm run dev:all`                                         | Vite 5173 e Express 3002                           |
| Somente frontend                   | `npm run dev`                                             | Requer API acessível                               |
| Somente API real                   | `npm run backend`                                         | Requer `apps/api/.env`                             |
| Frontend + API simulada            | `npm run dev:mock`                                        | Demonstração sem banco                             |
| Somente API simulada               | `npm run mock`                                            | Porta 3001                                         |
| Restaurar dados do mock            | `npm run mock:reset`                                      | Recria `db.json` a partir do seed                  |
| Mock via Docker (sem banco)        | `docker compose --profile mock up mock web-mock --build`  | Frontend 5174 e mock 3001                          |
| Gerar Prisma Client                | `npm run db:generate`                                     | Execute após alterar o schema                      |
| Criar migration em desenvolvimento | `npm run db:migrate`                                      | Gera e aplica uma migration                        |
| Aplicar migrations versionadas     | `npm run db:deploy`                                       | Apropriado para CI e ambientes implantados         |
| Aplicar seed                       | `npm run db:seed`                                         | Cria os dados iniciais                             |
| Abrir Prisma Studio                | `npm run db:studio`                                       | Interface de inspeção do banco                     |
| Estado dos jobs                    | `npm run jobs:status`                                     | Inspeciona a fila pg-boss                          |
| Reprocessar jobs                   | `npm run jobs:redrive`                                    | Reenvia efeitos pendentes conforme a implementação |
| Build completo                     | `npm run build`                                           | shared, web e API                                  |

Use `Ctrl+C` para encerrar processos em desenvolvimento.

### Ambiente Docker (teste rápido)

O `docker-compose.yml` da raiz dispensa a configuração manual de `.env`. Na primeira subida, `docker/init-db.mjs` espera o Postgres, aplica `prisma migrate deploy` e roda o seed; nas subidas seguintes ele mantém os dados já cadastrados. O script `docker/postgres-init.sql` cria a extensão `pgcrypto`, exigida pela migration do pg-boss.

Endereços: frontend <http://localhost:5173>, API <http://localhost:3002>, Swagger <http://localhost:3002/docs>. As contas demo estão listadas no [Manual de instalação](manual-de-instalacao.md#2-testar-com-docker-caminho-mais-simples). Para trocar portas ou segredos, use as variáveis `WEB_PORT`, `API_PORT`, `JWT_SECRET`, `POSTGRES_PASSWORD` e `CORS_ORIGIN` em um `.env` na raiz.

## 2. Operação da API real

Antes de iniciar, confirme:

- `DATABASE_URL` e `JWT_SECRET` configurados;
- migrations aplicadas;
- frontend incluído em `CORS_ORIGIN`;
- cookies compatíveis com HTTP local ou HTTPS;
- storage e SMTP configurados quando essas funções forem exercitadas.

### Saúde e contrato

| Endereço                                  | Uso                                |
| ----------------------------------------- | ---------------------------------- |
| `GET http://localhost:3002/health`        | Saúde da API e conexão com o banco |
| `http://localhost:3002/docs`              | Interface OpenAPI                  |
| `http://localhost:3002/docs/openapi.json` | Documento OpenAPI em JSON          |

Respostas de erro seguem o formato `{ statusCode, error, message, details? }`. Erros internos não devem expor stack, senha, token, CPF, CNPJ ou segredo.

### Banco e migrations

1. Altere `apps/api/prisma/schema.prisma`.
2. Gere uma migration com `npm run db:migrate`.
3. Revise o SQL criado em `apps/api/prisma/migrations`.
4. Gere o client com `npm run db:generate`.
5. Execute os testes contra `TEST_DATABASE_URL`.
6. Em outro ambiente, aplique com `npm run db:deploy`.

Evite usar `db:push` para validar uma entrega: ele sincroniza o estado final, mas não prova que a sequência de migrations funciona.

### Banco de testes

`TEST_DATABASE_URL` deve apontar para um banco exclusivo. Nunca rode reset ou testes destrutivos no banco principal. Se a variável não estiver disponível, algumas suítes podem ser ignoradas; uma validação de CI confiável deve tratar a ausência do banco como erro.

## 3. Autenticação e sessões

- access tokens JWT são curtos e ficam em memória no frontend;
- refresh tokens são opacos, rotacionados e armazenados como hash no banco;
- o refresh é transportado em cookie `httpOnly`;
- reutilização de refresh token revoga a cadeia da sessão;
- login possui limite por IP e e-mail.

Em desenvolvimento local por HTTP, `COOKIE_SECURE` precisa ser `false`. Em produção HTTPS, use cookie seguro e revise `COOKIE_SAME_SITE`, CORS e proteção contra requisições entre origens.

## 4. Organizações e permissões

Um usuário pode participar de mais de uma organização por `Membership`. As permissões efetivas dependem da organização selecionada, do papel do membro e das regras CASL.

Ao investigar um 403:

1. confirme que o usuário está autenticado;
2. confirme que o vínculo está `ATIVO`;
3. confira a organização selecionada;
4. confira o papel e a permissão exigida;
5. tente acessar o recurso de outra organização somente em banco de teste.

A organização deve manter pelo menos um administrador; remover ou rebaixar o último deve retornar 409.

## 5. Storage e uploads

O módulo usa uma API compatível com S3. O bucket deve ser privado e o cliente recebe URLs assinadas pela aplicação.

Confirme:

- endpoint, região, bucket e credenciais;
- `STORAGE_FORCE_PATH_STYLE` conforme o provedor;
- limite e tipo de arquivo aceito por cada recurso;
- `Content-Type` detectado pelo conteúdo;
- expiração das URLs assinadas;
- remoção de objetos quando o registro dono for apagado.

Sem configuração de storage, as rotas correspondentes podem responder 503 enquanto o restante da API continua disponível.

## 6. Jobs e notificações

Com `JOBS_ENABLED=true`, efeitos assíncronos são publicados pelo outbox e processados pelo pg-boss. Use `npm run jobs:status` para diagnóstico e `npm run jobs:redrive` quando for necessário reprocessar efeitos suportados.

Sem `SMTP_HOST`, o Nodemailer usa transporte JSON. Para e-mail local, pode-se utilizar Mailpit; os testes usam servidor SMTP em processo.

## 7. API simulada

O mock mantém seus dados em `apps/web/mock-server/db.json`, criado a partir de `db.seed.json`.

```bash
npm run dev:mock
npm run mock:reset
```

Use o mock para demonstração de interface e contrato. Não o use para validar:

- segurança JWT;
- isolamento real entre usuários e organizações;
- concorrência e transações;
- migrations;
- jobs;
- upload privado;
- envio de e-mail.

## 8. Rotina de qualidade

```bash
npm ci
npm run check:workspaces
npm run check:shared-imports
npm run check:deps
npm run check:contract
npm run db:generate
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

Todos os passos devem passar antes do merge. Se um teste estiver desatualizado, atualize o teste junto com a mudança de contrato; não o remova apenas para deixar o pipeline verde.

## 9. CI e segurança

O workflow atual executa instalação, verificações do monorepo, Prisma, lint, formatação, tipos, testes e build. Pull requests disparam o CI; pushes diretos são configurados para a `main`.

Limitações atuais:

- testes dependentes de banco podem ser ignorados quando secrets não estão configurados;
- não há workflow dedicado a SAST, secret scanning, auditoria de dependências, Trivy ou DAST;
- não há deploy automático;
- não há limite mínimo de cobertura configurado.

Esses pontos devem ser tratados como pendências de infraestrutura, não como garantias já atendidas.

## 10. Fluxo de branches e PRs

1. Atualize a `dev` local.
2. Crie uma branch de trabalho.
3. Faça commits pequenos e relacionados.
4. Execute a rotina de qualidade.
5. Abra o PR com base `dev` e compare a sua branch.
6. Aguarde CI e revisão antes do merge.
7. Não use force-push em branches compartilhadas sem combinar com a equipe.

## 11. Diagnóstico rápido

| Sintoma                                 | Verificação                                                          |
| --------------------------------------- | -------------------------------------------------------------------- |
| Proxy do Vite retorna `ECONNREFUSED`    | API não iniciou; confira `DATABASE_URL`, `JWT_SECRET` e a porta 3002 |
| `/health` retorna 503                   | conexão, SSL ou migrations do PostgreSQL                             |
| Rotas privadas retornam 401             | access token, restauração da sessão e cookie de refresh              |
| Rotas da organização retornam 403       | membership, organização ativa e papel                                |
| Upload retorna 503                      | variáveis `STORAGE_*`                                                |
| Notificação não envia e-mail            | SMTP e estado do job/outbox                                          |
| Teste passa sozinho e falha no conjunto | isolamento do banco, reset, temporizadores e cache                   |
| Migration falha, mas `db push` funciona | cadeia de migrations inconsistente; corrija o SQL versionado         |
| Imagens externas não carregam           | disponibilidade da URL remota                                        |

## 12. Limitações operacionais atuais

- sem deploy automático;
- sem monitoramento e logs centralizados;
- pipeline de segurança especializado ainda pendente;
- acessibilidade completa ainda não validada;
- o mock não representa o ambiente real;
- a suíte completa precisa permanecer verde para que a branch seja considerada validada.
