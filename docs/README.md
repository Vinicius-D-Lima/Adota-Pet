# Documentação do AdotaPet

Esta pasta descreve o produto, a arquitetura, a operação, os testes e a evolução do AdotaPet.

> **Estado atual:** o repositório é um monorepo npm workspaces formado por `@adotapet/web` (`apps/web`), `@adotapet/api` (`apps/api`) e `@adotapet/shared` (`packages/shared`). A aplicação completa usa React, Express, PostgreSQL, Prisma e autenticação JWT. O json-server continua disponível apenas como modo de demonstração e desenvolvimento sem banco. Há também um `docker-compose.yml` opcional que sobe Postgres local, API e frontend para testar sem configurar credenciais. Documentos como o plano, as decisões e o histórico registram fases anteriores e não devem ser interpretados como fotografia do código atual.

## Índice

| Documento                                                      | Para que serve                                                                           |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [Visão geral](visao-geral.md)                                  | Estado atual do produto, escopo entregue, execução e limitações                          |
| [Funcionalidades](funcionalidades.md)                          | Telas, rotas e regras de negócio                                                         |
| [Arquitetura](arquitetura.md)                                  | Stack, estrutura, autenticação, fluxo de dados, cache e contratos                        |
| [API simulada](api-simulada.md)                                | Contrato e limitações do modo demonstrativo com json-server                              |
| [Componentes de UI](componentes-ui.md)                         | Biblioteca de componentes do frontend                                                    |
| [Qualidade, testes e CI](qualidade-e-ci.md)                    | Scripts, ESLint, Prettier, Vitest e GitHub Actions                                       |
| [Testes do monorepo](testes/monorepo.md)                       | Verificações `MONO-01` a `MONO-06`                                                       |
| [Testes do backend](testes/README.md)                          | Catálogo de testes funcionais, de segurança e de infraestrutura                          |
| [Integração do storage](storage-integracao.md)                 | Arquivos privados, uploads e URLs assinadas                                              |
| [Permissões no frontend](permissoes-frontend.md)               | Organizações, seleção do contexto e regras consumidas pela interface                     |
| [Decisões técnicas](decisoes.md)                               | Registro cronológico das decisões e das soluções que as substituíram                     |
| [Histórico](historico.md)                                      | Linha do tempo de PRs e issues                                                           |
| [Roadmap e pendências](roadmap.md)                             | Trabalho ainda necessário e limitações conhecidas                                        |
| [Manual de instalação](manual-de-instalacao.md)                | Docker, preparação do ambiente, banco, execução, build e problemas comuns                |
| [Manual de operação](manual-de-operacao.md)                    | Rotina da aplicação real e do modo mock, migrations, jobs, storage, e-mail e diagnóstico |
| [Manual do usuário](manual-do-usuario.md)                      | Uso por adotantes, responsáveis, organizações e moderadores                              |
| [Plano de Projeto](plano-de-projeto.md)                        | Plano v1.0 entregue pela equipe; documento histórico                                     |
| [Escopo prometido x entregue](escopo-prometido-vs-entregue.md) | Comparação do escopo acadêmico original com a evolução posterior                         |
| [Prototipagem e refinamento](prototipagem-e-refinamento.md)    | Evolução do protótipo; documento histórico                                               |

## Comece por aqui

- **Quero testar sem configurar nada:** [Manual de instalação → Docker](manual-de-instalacao.md#2-testar-com-docker-caminho-mais-simples).
- **Quero rodar a aplicação completa:** [Manual de instalação](manual-de-instalacao.md#7-preparar-o-banco-e-executar-a-aplicação-completa).
- **Quero rodar sem banco:** [Manual de instalação](manual-de-instalacao.md#8-executar-o-modo-de-demonstração).
- **Quero usar o sistema:** [Manual do usuário](manual-do-usuario.md).
- **Quero entender o código:** [Arquitetura](arquitetura.md).
- **Quero entender uma regra de negócio:** [Funcionalidades](funcionalidades.md).
- **Quero validar uma alteração:** [Qualidade, testes e CI](qualidade-e-ci.md) e [Testes do backend](testes/README.md).
- **Quero saber o que ainda falta:** [Roadmap e pendências](roadmap.md).

## Fonte de verdade

Em caso de divergência:

1. schemas e migrations do código definem o contrato executável;
2. [Arquitetura](arquitetura.md) e [Funcionalidades](funcionalidades.md) descrevem a versão atual;
3. plano, prototipagem, decisões e histórico preservam o contexto da época em que foram escritos.
