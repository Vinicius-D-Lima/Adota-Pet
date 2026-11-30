# Decisões técnicas

Registro curto das escolhas que moldaram o projeto: o contexto, a decisão e a consequência. A ordem é aproximadamente cronológica.

## 1. Entregar só o frontend, com API simulada

- **Contexto:** o prazo é de entregar o frontend. O backend, a autenticação e a organização de ONGs vêm depois.
- **Decisão:** o frontend não depende de backend. Ele consome uma API REST simulada com **json-server** (`apps/web/mock-server/`), com contrato, validação e erros próprios. Foi considerada a alternativa de interceptar as requisições no navegador (MSW); a escolha foi o json-server por ser um servidor de verdade, com persistência em arquivo.
- **Consequência:** o contrato do mock é o contrato que o backend real vai implementar. O frontend só precisa trocar `VITE_API_URL`. Em troca, é preciso hospedar o mock à parte para publicar um link (ver [Visão geral](visao-geral.md#publicar-o-frontend)).

## 2. TypeScript em modo `strict`

- **Decisão:** migrar todo o frontend de JavaScript para TypeScript (issue #2, PR #10), com `strict`, `noUnusedLocals` e `noUnusedParameters`.
- **Consequência:** erros de tipo aparecem no CI (`typecheck`). Foi também o que apontou incompatibilidades entre schemas e testes que o navegador e o Git não mostravam.

## 3. TanStack Query para o estado do servidor, Zod para o contrato

- **Decisão:** todo dado vindo da API fica no cache do TanStack Query (nada de `useState` + `useEffect` com `fetch`), e toda resposta é validada com um schema Zod. Os tipos TypeScript são **derivados** dos schemas.
- **Consequência:** uma única fonte de verdade para formato e tipo; contadores, corações e listas ficam sincronizados pelo mesmo cache; erros de contrato aparecem imediatamente.

## 4. O contrato é testado, não só descrito

- **Contexto:** a lista de solicitações ficou em "Carregando…" no navegador, mesmo com todos os testes unitários passando. O schema do pet embutido exigia `distanceKm`, que o servidor não manda nessa rota.
- **Decisão:** `requestPetSchema` omite `distance` e `distanceKm`, e `apps/web/mock-server/contract.test.js` valida as respostas **reais** do servidor contra os schemas do frontend.
- **Consequência:** uma divergência entre mock e frontend vira um teste vermelho, e não um bug visual.

## 5. Filtros na URL

- **Decisão:** busca, filtros e ordenação ficam em `useSearchParams`, com valores validados contra uma lista permitida.
- **Consequência:** links compartilháveis, botão voltar funcional e nenhum estado perdido ao recarregar. O porte aceita vários valores com parâmetro repetido (`size=A&size=B`), padrão que o mock e o cliente HTTP entendem.

## 6. Favoritos otimistas, com fila

- **Decisão:** favoritar muda a tela na hora; as chamadas entram numa fila para chegarem ao servidor na ordem dos cliques; se uma falha, só aquele pet é desfeito e um aviso aparece; a ressincronização só acontece quando a fila esvazia.
- **Consequência:** a interface é rápida, e cliques rápidos não geram estado inconsistente.

## 7. Bloquear a duplicada antes, e manter o 409 como rede de segurança

- **Decisão:** o frontend esconde o botão de seguir e mostra um aviso quando já existe solicitação ativa para o pet. O servidor continua respondendo 409, e o frontend continua tratando esse erro.
- **Regra do redirecionamento do questionário:** só redireciona quem ainda não começou a preencher e com a lista já atualizada. Antes, qualquer lista que revelasse uma solicitação ativa tirava a pessoa da tela, o que perderia as respostas e atropelaria a ida para a confirmação (a solicitação recém-criada também conta como ativa).
- **Consequência:** a pessoa descobre cedo, sem perder trabalho, e o servidor continua sendo a fonte da verdade.

## 8. Cancelar pede confirmação

- **Decisão:** um modal acessível (`ConfirmDialog`) antes de cancelar. Foco inicial na opção segura, foco preso, Esc e clique fora fecham sem cancelar, e o resto da página fica inerte.
- **Consequência:** cancelamento deixou de ser irreversível por um clique. Depois de cancelar, o foco vai para o cartão, porque o botão de origem some junto com o status.

## 9. Erros e "não encontrado" explícitos

- **Decisão:** página 404 em vez de redirecionar silenciosamente para o início; telas próprias para pet e solicitação inexistentes; `ErrorBoundary` na raiz e por rota.
- **Consequência:** nenhuma URL errada ou erro de renderização termina em tela em branco ou em redirecionamento sem explicação.

## 10. Páginas sob demanda

- **Decisão:** `React.lazy` + `Suspense` em todas as páginas.
- **Consequência:** o bundle inicial diminuiu de cerca de 384 kB para 330 kB. Imagens fora da primeira dobra usam `loading="lazy"`, e todas têm `width` e `height`.

## 11. Biblioteca de componentes própria, sem framework de componentes

- **Decisão:** componentes em `apps/web/src/components/ui` com props consistentes (`variant`, `size`, `loading`, `invalid`...). A variante `ghost` foi renomeada para `secondary`. Na época os estilos eram CSS puro; hoje são Tailwind (ver decisão 16).
- **Consequência:** telas mais curtas e uniformes. O custo foi converter todas as páginas, e quem escrever código novo deve usar os componentes (e não classes `button ...` soltas).

## 12. A compatibilidade é calculada no cliente

- **Decisão:** `calculateCompatibility` roda no navegador, com 7 critérios de peso igual.
- **Consequência:** simples e testável, sem rota no mock. A área da organização reutilizava o mesmo cálculo para mostrar o score no detalhe da solicitação. A decisão 34 moveu o cálculo para o backend; o cálculo local ficou apenas como fallback do modo demo/respostas antigas.

## 13. Sem Next.js

- **Decisão:** manter React + Vite. A issue #7 (migração condicional para Next.js) foi encerrada como **não planejada**.
- **Consequência:** menos mudança de arquitetura antes do backend. Se um dia o servidor de renderização for necessário, a decisão pode ser reaberta.

## 14. Mesclar a `dev` na branch, nunca rebase

- **Decisão:** conflitos se resolvem trazendo a `dev` para a branch do PR (`git merge origin/dev`), sem reescrever histórico nem usar force-push.
- **Consequência:** quem já tem a branch no computador não perde nada. O PR de componentização (o mais invasivo) foi deixado por último na fila de mescla, para que o conflito fosse resolvido uma só vez.

## 15. Validar a mescla antes de mesclar

- **Contexto:** os PRs passavam no CI sozinhos, mas o CI roda sobre o resultado da mescla com a `dev`, e alguns problemas só apareciam depois que outro PR entrava (por exemplo, um teste que usava um pet com solicitação ativa e passou a ser redirecionado).
- **Decisão:** simular a sequência de mesclas, resolver os conflitos e rodar a bateria completa antes de mesclar, em vez de descobrir no CI.

## 16. Tailwind CSS em vez de CSS puro

- **Contexto:** o plano da disciplina pede um framework CSS de mercado, e o projeto tinha cerca de 2.400 linhas de CSS global em `styles.css` e `ui.css`. O pedido não dizia qual framework usar.
- **Decisão:** **Tailwind CSS 4**, pelo plugin `@tailwindcss/vite`, com as cores, as fontes e a sombra do projeto como tokens no `@theme` (`apps/web/src/index.css`) e `tailwind-merge` para combinar classes. Alternativas consideradas: Bootstrap e Chakra UI (trazem componentes e visual prontos, o que obrigaria a refazer o layout; o Tailwind permite manter o desenho atual).
- **Consequência:** `styles.css` e `ui.css` deixaram de existir; as classes ficam no JSX; os breakpoints antigos (720, 820 e 920 px) foram consolidados em `md` (768 px) e `lg` (1024 px). Como o Tailwind redefine alguns padrões do navegador (altura de linha, margens de títulos e parágrafos), a camada `base` de `index.css` os restaura para manter o visual. A escolha é uma **suposição de quem executou a tarefa** e pode ser trocada em outra rodada.

## 17. react-hook-form nos formulários

- **Decisão:** o questionário e o perfil usam react-hook-form com `zodResolver`, reaproveitando os schemas Zod do contrato. `watch` foi trocado por `useWatch` (compatível com a regra `react-hooks/incompatible-library`), e as mensagens de "perfil atualizado" e de falha do envio são derivadas da identidade dos valores do formulário, e não de `useEffect`.
- **Consequência:** a validação por campo e o estado `isDirty` vêm da biblioteca, e `apps/web/src/utils/zodFieldErrors.ts` foi removido. Erros 400 do servidor entram com `setError`. Os campos de seleção de sim ou não usam `setValueAs`, que também é aplicado aos valores iniciais e por isso aceita booleanos.

## 18. Seed com 12 pets e uma solicitação de cada status

- **Contexto:** o adotante só cria e cancela solicitações, e na primeira versão do mock nada levava uma solicitação a `Aprovada` ou `Recusada`. Esses status passaram a ser decididos pela instituição (PR #86), mas um exemplo de cada um continua útil na demonstração inicial.
- **Decisão:** o `db.seed.json` passou de 6 para 12 pets (a segunda página da listagem ficou útil) e traz as solicitações `SOL-1039` (`Aprovada`), `SOL-1040` (`Recusada`), `SOL-1041` (`Cancelada`) e `SOL-1042` (`Em análise`).
- **Consequência:** a próxima solicitação criada é a `SOL-1043`; os testes do servidor passaram a conferir o seed (12 pets, um de cada status e o 409 ao cancelar uma `Aprovada`).

## 19. Backend em Express, não em NestJS

- **Contexto:** a issue #47 recomendava NestJS (módulos, injeção de dependências e Swagger prontos). A equipe é pequena, o prazo é curto e os schemas Zod do frontend já existem.
- **Decisão:** **Express**, com a estrutura de pastas por módulo definida na #47 e Zod para validação, reaproveitando os schemas do pacote compartilhado.
- **Consequência:** menos conceitos novos e nenhuma cerimônia, mas a organização (camadas, validação, tratamento de erros, guards) é montada à mão. As issues #28, #47 e #48 foram reescritas sem as referências ao NestJS (`@Roles`, `@CurrentUser`, `@nestjs/*`).

## 20. PostgreSQL, não MongoDB

- **Contexto:** o plano de gerência, o business case e o dicionário da EAP citam **MongoDB**. O backlog de issues (#18 a #51) descreve um modelo muito relacional: organizações, membros com papéis, solicitações com histórico, adoções, check-ins, avaliações e denúncias.
- **Decisão:** **PostgreSQL**, porque regras como "uma solicitação ativa por pet e adotante" (índice único parcial), "aprovar cria exatamente uma adoção" (transação) e "a organização tem ao menos um administrador" ficam garantidas pelo banco.
- **Consequência:** os documentos de gerência ainda dizem MongoDB (pacotes 1.3.3 e 1.5.8 do dicionário da EAP). A atualização deles cabe à equipe de gerência, e a divergência está registrada aqui.

## 21. Prisma com migrations

- **Decisão:** **Prisma** como ORM, com migrations versionadas, tipos TypeScript gerados e seed. O `@casl/prisma` usa os mesmos modelos para filtrar as consultas.
- **Consequência:** consultas muito complexas podem exigir SQL bruto (`$queryRaw`), sempre parametrizado.

## 22. Autenticação com JWT curto e refresh rotacionado em cookie httpOnly

- **Decisão:** access token JWT de cerca de 15 minutos, enviado em `Authorization: Bearer` e guardado só em memória no frontend. Refresh token de cerca de 7 dias em cookie `httpOnly`, `Secure` e `SameSite`, rotacionado a cada uso e guardado no banco só como hash. Senha com argon2.
- **Consequência:** o reuso de um refresh antigo derruba a cadeia inteira de tokens do usuário. É o modelo mais trabalhoso de acertar, por isso a #48 traz 16 testes obrigatórios (ver [Testes do backend](testes/README.md)).

## 23. Permissões com CASL

- **Decisão:** **CASL** (`@casl/ability` e `@casl/prisma`), com negação por padrão e a matriz de permissões da #28 como fonte da verdade.
- **Consequência:** as regras "só dentro da minha organização" viram condições do CASL, e as listagens usam `accessibleBy` para nunca devolver registros de outra organização. O frontend pode reaproveitar as mesmas regras.

## 24. Arquivos pela API do S3, com SeaweedFS no Docker

- **Contexto:** a issue #24 sugeria o MinIO. A edição comunitária do MinIO deixou de publicar imagens Docker em outubro de 2025 e entrou em modo de manutenção em dezembro de 2025.
- **Decisão:** o código usa a API do S3 (`@aws-sdk/client-s3`), e o ambiente local roda o **SeaweedFS** (Apache-2.0). Fotos e anexos passam por um módulo único (#94), com bucket privado e URLs assinadas.
- **Consequência:** trocar para Cloudflare R2 ou S3 é só mudar variáveis de ambiente, sem alterar código.

## 25. Jobs em segundo plano com pg-boss

- **Decisão:** **pg-boss** (MIT), que usa o próprio PostgreSQL como fila, sem Redis. Cobre retentativa, agendamento, dead letter e enfileirar na mesma transação dos dados (#95).
- **Consequência:** nenhum serviço a mais para manter. Em troca, a fila usa o mesmo banco; neste tamanho de projeto isso não pesa. BullMQ com Redis continua uma saída se a carga crescer.

## 26. Monorepo com npm workspaces

- **Decisão:** `apps/web`, `apps/api` e `packages/shared`, este último com os schemas Zod compartilhados entre frontend e backend (#3). A raiz declara `"workspaces": ["apps/*", "packages/*"]` e delega `dev`, `build`, `test`, `lint` e `typecheck` para os pacotes. Não há Turborepo nem pnpm nesta etapa.
- **Consequência:** o contrato de dados passa a ser único: mudar um campo obrigatório no pacote compartilhado quebra o `typecheck` de quem não acompanhou. Os IDs `MONO-01` a `MONO-06` registram a instalação, os builds, o consumo do shared por web e api, a quebra de contrato, os checks por workspace no CI e a versão única de `zod`/`@casl/ability` (veja [`docs/testes/monorepo.md`](testes/monorepo.md)).

## 27. Testes do backend com Vitest e supertest, catalogados por ID

- **Decisão:** Vitest e supertest contra um Postgres real de teste. Cada teste tem um ID (por exemplo `AUTH-07`) que aparece no nome do teste e em um documento por módulo em [`docs/testes/`](testes/README.md). Cada issue de backend traz uma seção "Testes obrigatórios" com os seus IDs.
- **Consequência:** são 238 testes catalogados (112 de segurança). O catálogo é a especificação, escrita antes do código, e precisa ser mantida em dia.

## 28. Docker para o projeto inteiro, com Hadolint e Trivy

- **Decisão original:** web, api, banco, storage e e-mail de desenvolvimento (Mailpit) sobem com `docker compose` (#96). O **Hadolint** revisa os Dockerfiles e o **Trivy** varre imagens e configuração; o CI falha em vulnerabilidades **HIGH** e **CRITICAL que já tenham correção disponível**.
- **Consequência:** vulnerabilidades sem correção não bloqueiam, para não travar o projeto por algo que ninguém consegue resolver. Elas aparecem no relatório.
- **Revisão (#47):** o Postgres já está na nuvem (Neon), então **não usaremos Docker neste projeto**. O plano de contêineres para banco/storage/e-mail fica suspenso; os testes de API usam um database separado no mesmo servidor gerenciado.
- **Revisão posterior (ambiente de teste):** voltou a existir um `docker-compose.yml` mínimo, apenas para facilitar a avaliação do projeto — Postgres local + API + frontend, com migrations e seed automáticos. Ele não substitui o Neon no fluxo de desenvolvimento/CI, não inclui storage nem e-mail e não entrou no CI (ver decisão 39).

## 29. Segurança no pipeline

- **Decisão:** Dependabot, `npm audit`, Gitleaks, CodeQL, permissões mínimas no workflow e actions fixadas por SHA (#97), mais ZAP e Schemathesis em execução noturna (#98).
- **Consequência:** o que roda em todo PR é rápido e grátis. Os testes dinâmicos, mais lentos, rodam à noite para não atrasar os PRs.

## 30. Base transversal da API, sem Docker (#47)

- **Decisão:** `apps/api` centraliza configuração validada por Zod (fail-fast), erro padrão com `details`, validação de `body`/`query`/`params` pelos schemas de `@adotapet/shared`, helmet, CORS por origem configurada, rate limit, limite de corpo, logs pino com `requestId` e redação de dados sensíveis, health com consulta ao banco e OpenAPI derivada das rotas e dos schemas. O banco de desenvolvimento e o de teste ficam no Neon: o setup do Vitest cria um database com sufixo `_test`, aplica migrations e trunca as tabelas entre testes.
- **Consequência:** todo módulo seguinte herda a mesma base sem reimplementar infraestrutura. Nenhum teste aponta para o banco principal; se não houver URL de teste, só os dois testes de integração são ignorados. Os 12 IDs `INF-01` a `INF-12` estão em [`docs/testes/infra-api.md`](testes/infra-api.md).

## 31. Implementação da autenticação no backend (#48)

- **Contexto:** a decisão 22 definiu o modelo (JWT curto + refresh rotacionado em cookie), mas não as bibliotecas nem como conviver com os módulos legados que ainda leem `X-Demo-User-Id`.
- **Decisão:** `jose` para JWT HS256 (algoritmo fixo na verificação, o que rejeita `alg: none` e troca de algoritmo), `@node-rs/argon2` para senhas (hash `$argon2id$`, sem etapa de compilação nativa no CI) e SHA-256 do token opaco para o refresh no banco. `platformRole` (`USUARIO`/`MODERADOR`) é um enum novo, separado de `role`/`roles`, que pertencem ao contrato do mock. O middleware `requireAuth` preenche `req.auth`/`req.user`; `currentUser` prefere essa identidade quando presente, mantendo o cabeçalho demo apenas como transição até o frontend #4.
- **Consequência:** cadastro descarta campos privilegiados por padrão do Zod (sem `.strict()` no corpo de registro), login roda argon2 mesmo para e-mail inexistente e reuso de refresh revoga a cadeia inteira. As rotas ficam em `/auth/*` e `/api/auth/*`, com `GET /me` como alias. O e-mail virou único no banco; o seed dá um e-mail válido ao `demo-empty`, que vinha com `""` do mock. Sem URL de banco, os 16 testes `AUTH-*` são ignorados como `INF-11`/`INF-12` (ver [`docs/testes/auth.md`](testes/auth.md)).

## 32. Armazenamento de arquivos: API S3, SeaweedFS e URLs assinadas pela API (#94)

- **Contexto:** a issue #24 sugeria MinIO, mas a edição comunitária parou de publicar imagens em outubro de 2025 e entrou em manutenção em dezembro de 2025. A decisão 28 suspendeu o Docker, então não há compose onde subir SeaweedFS.
- **Decisão:** o código depende apenas da API S3 (`@aws-sdk/client-s3` e `@aws-sdk/s3-request-presigner`) atrás da interface `StorageProvider`. O backend local recomendado é SeaweedFS (Apache-2.0), executado fora do projeto; R2/S3 trocam apenas variáveis de ambiente. O bucket é privado e o cliente recebe uma **URL assinada da própria API** (HMAC curto via `jose`), não uma URL do bucket. A rota de entrega valida a assinatura, busca o objeto com credenciais no servidor e responde com `Content-Type` detectado e `X-Content-Type-Options: nosniff`. O tipo vem da assinatura do arquivo (`file-type`), o nome do objeto é UUID gerado no servidor e os limites são por escopo. A tabela `StorageObject` guarda o vínculo com o registro dono e permite apagar objetos órfãos.
- **Consequência:** ausência/expiração de assinatura retorna 403 de forma idêntica em qualquer provedor (não dependemos da política de bucket do emulador), e `nosniff` pode ser aplicado na resposta — algo que uma URL presignada direta não permitiria. Os nove testes `STO` rodam com um S3 em processo (`s3rver`), sem Docker. Os módulos `#24`, `#26`, `#29` e `#49` ainda não usam o storage; o checklist de integração está em [`storage-integracao.md`](storage-integracao.md).

## 33. Favoritos persistidos, paginados e resumidos (#51)

- **Decisão:** `Favorite` usa par único `(userId, petId)` e `createdAt`; PUT é `upsert` e DELETE é `deleteMany`, ambos 204. `GET /me/favorites` aceita `page`/`limit` (padrão 1/12, máximo 100), devolve `{ data, total }` com `total` **global** e um resumo do pet (sem coordenadas/descrição) com `status` obrigatório, para que adotados/arquivados continuem visíveis e sinalizados. `GET /me/favorites/ids` continua sem paginação para o frontend marcar os corações sem baixar a lista.
- **Consequência:** o frontend usa os mesmos schemas Zod de `@adotapet/shared` (fonte única do contrato), com `useInfiniteQuery` para "carregar mais". O mock-server espelha o mesmo contrato, então os modos demo e real não divergem. Os sete testes `FAV` rodam contra o Postgres de teste sem Docker.

## 34. Área da instituição com autorização no servidor, fila filtrada e matching persistido (#19/#26/#28)

- **Contexto:** as telas e os endpoints da instituição já existiam, mas a matriz de permissões era aplicada só no cliente: todo `GUARDIAN` com JWT recebia `ADMIN`, e o cabeçalho `X-Demo-Role: VOLUNTEER` era ignorado na API real. Filtros e contadores da fila eram calculados no navegador, e o score de compatibilidade também.
- **Decisão:** `User.organizationRole` (`ADMIN`/`VOLUNTEER`, padrão `ADMIN`) persiste o papel na instituição — o modelo ainda não tem uma entidade `Organization` separada, então o papel é por usuário guardião. `requirePermission` aplica a matriz `requests:view|review|reject|approve` em **toda** rota de `/me/received-requests`; `X-Demo-Role` continua valendo apenas no mock, onde não há JWT. Moderadores da plataforma (`platformRole: MODERADOR`) seguem como ADMIN. `GET /me/received-requests` aceita `?stage=` e `?petId=` e devolve `counters` (calculados pets primeiro, etapa depois) e `pets` para o filtro. O score de compatibilidade de 7 critérios foi portado para `apps/api/src/matching.ts` e volta no campo `matching` do detalhe; o frontend prefere esse valor e cai no cálculo local quando ausente. `interviewApiSchema` e `rejectionFormSchema` passaram a validar também no servidor (tipo inválido deixou de cair silenciosamente em "Entrevista online").
- **Consequência:** esconder o botão virou UX, não segurança: uma chamada direta de voluntário para aprovar retorna 403. `lat`/`lng` de pets passaram a ser opcionais e anuláveis no contrato compartilhado, porque pets legados voltam sem coordenadas e isso quebrava o parse da fila no modo real. Os testes `RBAC`, `ORG`, `AGD` e `MATCH` em `apps/api/src/organization.test.ts` rodam contra o Postgres de teste.

## 35. Notificações por eventos de domínio, com e-mail desacoplado (#30)

- **Contexto:** as rotas, os models, o sino e as páginas de notificação já existiam, mas nada no backend produzia os eventos: os tipos de domínio publicados eram só `NewRequestForOrganization`, e o worker correspondente não fazia nada.
- **Decisão:** os nove eventos (`RequestStatusChanged`, `AppointmentProposed`, `AppointmentConfirmed`, `MessageReceived`, `CheckInDue`, `CheckInOverdue`, `CheckInReviewed`, `NewRequestForOrganization`, `NewMatchingPet`) têm schemas `strictObject` em `src/events.ts`. Os produtores disponíveis hoje (status, agendamento, mensagem e nova solicitação) gravam no `EventOutbox` na **mesma transação** da mutação; os eventos de check-in e matching já têm schema e consumidor prontos para quando esses domínios existirem na API. O dispatch publica no pg-boss e um `NotificationService` isolado decide destinatário/canais, grava a notificação com id determinístico e enfileira o e-mail. `link` é sempre um caminho interno validado por `internalLinkSchema`; título/corpo passam por remoção de HTML e caracteres de controle. O e-mail usa Nodemailer com SMTP configurável: sem `SMTP_HOST`, transporte JSON; em desenvolvimento, Mailpit como processo local; nos testes, `smtp-server` em processo — nenhuma opção depende de Docker.
- **Consequência:** falha de SMTP não apaga a notificação in-app (o envio é um job separado com retry/backoff e dead letter). Reprocessar o mesmo evento não duplica notificação nem e-mail (`id` determinístico + `singletonKey` + `JobEffect`). Os schemas de query e preferências saíram de `@adotapet/shared`, então API, frontend e mock usam o mesmo contrato. Os nove testes `NOT` rodam contra o Postgres de teste sem serviços externos.

## 36. Chat da solicitação com REST + polling e limite dedicado (#22)

- **Contexto:** entity, rotas, frontend, mock e o evento `MessageReceived` já existiam, mas não havia testes de API com os IDs `CHAT-01`…`CHAT-09`, o corpo era validado à mão e o ID da mensagem era calculado com `findMany` fora da transação (risco de colisão em envios concorrentes).
- **Decisão:** o chat continua REST (`GET`/`POST`/`PATCH /requests/:id/messages[…]`) com polling de 5 s no cliente, mantendo o serviço de mensagens desacoplado do transporte. Query de cursor e corpo `{ body }` passam a ter schemas Zod em `@adotapet/shared`, os mesmos usados na OpenAPI. O ID `MSG-nnnn` vem de uma sequence do Postgres criada por migration, gerada dentro da transação que também enfileira o evento. Participante é o adotante ou a organização dona do pet; status final (Aprovada/Recusada/Cancelada) bloqueia só o envio. O limite de flood é configurável (`CHAT_RATE_LIMIT_MAX`) e registrado por instância da app, keyado pelo cliente autenticado.
- **Consequência:** os nove testes `CHAT` rodam com Vitest + supertest no Postgres de teste, sem Docker. HTML e `<script>` são gravados literalmente e o frontend os renderiza como texto; nenhuma resposta do chat inclui contato das partes.

## 37. Máquina de estados da solicitação com tabela própria e histórico (#20)

- **Contexto:** status eram rótulos livres (`Enviada`, `Em análise`, …) e duas rotas diferentes decidiam transições ad hoc; não havia auditoria, bloqueio por agendamento realizado nem controle de concorrência.
- **Decisão:** a transição passa a ter uma entrada única, `POST /requests/:id/transitions`, com corpo `{ to, reason? }` validado por schema compartilhado. A tabela `requestTransitionTable` (em `@adotapet/shared`) define origem, destino, papel e guardas; o atalho legado `ANALISE_QUESTIONARIO → APROVADA` e a rota antiga da instituição viram adapters da mesma tabela. Os códigos controlados (`ENVIADA` … `CANCELADA`) são gravados no banco, enquanto a API continua devolvendo os rótulos legados para não quebrar o frontend. Cada transição grava `RequestStatusHistory`, enriquece `RequestStatusChanged` com `from`/`to`/`actorId`/`reason` e usa `version` + `updateMany` condicional para que só uma transição simultânea vença. Avançar de `ENTREVISTA` exige entrevista online realizada; avançar de `VISITA_DOMICILIAR` exige visita presencial realizada.
- **Consequência:** os 11 testes `FSM` rodam com Vitest + supertest no Postgres de teste da nuvem, sem Docker. HTML no motivo é gravado como texto puro; erros de papel retornam 403, transições fora da tabela 409 com `transição inválida de X para Y`, e motivo ausente na recusa 400.

## 38. Agendamento com tabela própria e espelho no JSON da entrevista (#21)

- **Contexto:** entrevista e visita domiciliar eram só um JSON `interview` na solicitação, sem controle de horários confirmados, remarcação ou permissões por parte. A FSM (#20) continua lendo esse JSON para autorizar a saída da etapa.
- **Decisão:** a tabela `Appointment` guarda tipo, horários propostos em ISO UTC, horário confirmado e status (`PROPOSTO`…`REALIZADO`); as rotas novas separam quem propõe/marca realizado (instituição) de quem confirma/pede remarcação (adotante), com `isChatParticipant` para leitura. Ao marcar como realizado, o JSON `interview` é espelhado com `status: REALIZADA` e `completed: true`. Proposta, confirmação e pedido de remarcação entram no outbox na mesma transação; o novo evento `AppointmentRescheduleRequested` notifica os responsáveis.
- **Consequência:** as rotas antigas `/interview` seguem funcionando e os testes `AGD-01`…`AGD-09` cobrem o fluxo novo sem quebrar a máquina de estados. Os dois testes antigos com IDs `AGD` passaram a usar `AGD-LEGADO-*`.

## 39. Compose opcional para avaliação do projeto

- **Contexto:** para que o professor pudesse testar a aplicação sem criar conta em banco gerenciado nem configurar `.env`, era necessário um ambiente de execução autocontido. A decisão 28 suspendeu o Docker no fluxo de desenvolvimento e testes; esta decisão não a desfaz, apenas cria um caminho alternativo de demonstração.
- **Decisão:** um `Dockerfile` único gera a imagem do monorepo e o `docker-compose.yml` define um Postgres local (`postgres:16-alpine`, volume nomeado, extensão `pgcrypto` criada na inicialização) e um container `app` com frontend e API. `docker/init-db.mjs` espera o banco, aplica `prisma migrate deploy` e roda `db:seed` somente se a tabela `User` estiver vazia. Há um perfil `mock` opcional que sobe o json-server e o frontend em modo demo sem banco. Nenhuma variável é obrigatória: os padrões do compose são apenas para demonstração e podem ser sobrescritos por um `.env` na raiz.
- **Consequência:** `docker compose up --build` leva à aplicação em `localhost:5173` e à API em `localhost:3002`, com as mesmas contas do seed usadas no Neon. O banco do compose é independente e pode ser descartado com `docker compose down -v`. O CI continua sem Docker e usando o Postgres gerenciado; storage e SMTP seguem de fora do compose.

## Decisão pendente: acessibilidade

O trabalho de acessibilidade (#57) foi mesclado e depois **revertido** (PR #82). Ele não está na `dev`. Veja [Histórico](historico.md#o-revert-da-acessibilidade-81-e-82) e [Roadmap](roadmap.md#acessibilidade-57).
