# Visão geral

## O que é o AdotaPet

O AdotaPet é uma plataforma web de adoção responsável. Adotantes encontram animais, avaliam a compatibilidade com sua rotina, enviam solicitações e acompanham o processo. Pessoas protetoras e organizações divulgam pets, analisam candidatos, gerenciam adoções e registram informações de saúde. A plataforma também contempla acompanhamento pós-adoção, avaliações, denúncias e moderação.

## Estado atual

O repositório é um monorepo com:

- `apps/web`: frontend React + TypeScript;
- `apps/api`: API Express + Prisma;
- `packages/shared`: schemas Zod, tipos e contratos compartilhados;
- `apps/web/mock-server`: API simulada para demonstração sem PostgreSQL.

A aplicação real usa PostgreSQL, autenticação JWT, refresh token em cookie `httpOnly`, controle de acesso por função e vínculo com organizações. O modo mock continua útil para demonstrações isoladas, mas não substitui os controles de segurança nem a persistência real.

## Escopo implementado

### Adotantes

- cadastro, login, restauração e encerramento de sessão;
- perfil pessoal, moradia, rotina e preferências;
- busca, filtros, paginação, detalhe e favoritos;
- compatibilidade e questionário de adoção;
- solicitações, entrevistas, chat e acompanhamento por estágio;
- adoções e check-ins pós-adoção;
- notificações, preferências e buscas salvas;
- criação e acompanhamento de denúncias.

### Responsáveis e organizações

- perfil de responsável pessoa física ou instituição;
- organizações, membros, papéis e convites;
- cadastro e manutenção de pets;
- análise das solicitações recebidas;
- agendamento, aprovação, recusa e registro da adoção;
- prontuário médico, vacinação, castração, condições e exames;
- acompanhamento das adoções vinculadas à organização.

### Plataforma

- avaliações e reputação;
- denúncias com sigilo do denunciante;
- papel global de moderador;
- armazenamento privado compatível com S3 e URLs assinadas;
- jobs assíncronos com pg-boss;
- logs estruturados, rate limit, Helmet, CORS e OpenAPI.

## Modos de execução

### Docker (demonstração pronta)

Para testar sem configurar banco ou `.env`:

```bash
docker compose up --build
```

- Frontend: <http://localhost:5173>
- API: <http://localhost:3002>
- Saúde: <http://localhost:3002/health>
- OpenAPI: <http://localhost:3002/docs>

O compose sobe um Postgres local, aplica migrations e semeia as contas demo. Detalhes no [Manual de instalação](manual-de-instalacao.md#2-testar-com-docker-caminho-mais-simples).

### Aplicação completa

Requer Node.js 22, PostgreSQL acessível e `apps/api/.env` configurado.

```bash
npm ci
npm run db:generate
npm run db:deploy
npm run db:seed
npm run dev:all
```

- Frontend: <http://localhost:5173>
- API: <http://localhost:3002>
- Saúde: <http://localhost:3002/health>
- OpenAPI: <http://localhost:3002/docs>

### Demonstração sem banco

```bash
npm ci
npm run dev:mock
```

- Frontend: <http://localhost:5173>
- API simulada: <http://localhost:3001>

O mock usa contas e dados de demonstração. Ele não oferece a mesma autenticação, autorização, concorrência, jobs ou armazenamento da API real.

## Qualidade e estado de validação

O projeto possui lint, formatação, checagem de tipos, build, testes de frontend, schemas, API e segurança. O catálogo do backend cobre autenticação, autorização, BOLA/IDOR, injeção, uploads, exposição de dados, rate limit e concorrência.

> A existência dos testes não significa que a branch está sempre aprovada. Antes de entregar ou mesclar uma alteração, execute a bateria descrita em [Qualidade, testes e CI](qualidade-e-ci.md) e registre eventuais falhas. Na última revisão documental, o build e o typecheck passaram, mas a suíte completa ainda continha falhas que precisavam ser corrigidas.

## Limitações e pendências

- acessibilidade completa ainda precisa ser retomada e validada;
- não há deploy automático nem observabilidade centralizada;
- o pipeline dedicado de segurança e os testes dinâmicos continuam pendentes;
- a cadeia de migrations e a suíte completa devem permanecer verdes sem depender de `db push` como fallback;
- o modo mock é deliberadamente limitado e não representa a segurança do ambiente real;
- fotos externas dependem da disponibilidade dos provedores; uploads privados dependem da configuração de storage.

A lista atual está em [Roadmap e pendências](roadmap.md).

## Documentos históricos

[Plano de Projeto](plano-de-projeto.md), [Prototipagem e refinamento](prototipagem-e-refinamento.md), [Decisões técnicas](decisoes.md) e [Histórico](historico.md) registram etapas anteriores. Afirmações como “somente frontend”, “usuário fixo” ou “sem backend” continuam válidas para aquela fase, não para o estado atual da aplicação.
