# Roadmap e pendências

Estado das pendências técnicas e funcionais depois da entrada do backend real. Para decisões e etapas anteriores, consulte [Decisões técnicas](decisoes.md) e [Histórico](historico.md).

## Resumo atual

| Área                         | Estado                                                           |
| ---------------------------- | ---------------------------------------------------------------- |
| Frontend e API real          | Implementados no monorepo                                        |
| PostgreSQL e Prisma          | Implementados com schema, migrations e seed                      |
| JWT e sessões                | Implementados                                                    |
| Organizações e permissões    | Implementadas com membros, convites e CASL                       |
| Fluxo de adoção              | Solicitação, etapas, chat, adoção e acompanhamento implementados |
| Prontuário                   | Implementado                                                     |
| Denúncias e moderação        | Implementadas na API e acompanhamento disponível ao denunciante  |
| Notificações e buscas salvas | Implementadas                                                    |
| Storage e jobs               | Implementados; dependem da infraestrutura configurada            |
| Acessibilidade completa      | Pendente de retomada e validação                                 |
| Pipeline de segurança        | Pendente                                                         |
| DAST                         | Pendente                                                         |
| Deploy                       | Não automatizado                                                 |
| Suíte completa               | Precisa voltar a ficar integralmente verde                       |

## Prioridade 1: estabilidade

### Corrigir a suíte completa

A branch só deve ser considerada validada quando os testes de web, API e shared passarem em conjunto. Na última revisão documental, havia falhas em testes de API e frontend, incluindo fixtures de banco, respostas diferentes do contrato esperado, timeouts e mocks desatualizados.

A correção deve distinguir:

- regressão da aplicação;
- teste que não acompanhou uma mudança válida;
- dado de teste ou reset inconsistente;
- timeout ou falta de isolamento;
- dependência externa indisponível.

### Validar a cadeia de migrations

O banco de teste deve aplicar `prisma migrate deploy` desde uma base vazia. O fallback para `prisma db push` é útil em diagnóstico, mas não pode mascarar uma migration quebrada.

### Tornar o banco de teste obrigatório no CI

Testes de autenticação, autorização, concorrência e isolamento não devem ser silenciosamente ignorados porque `TEST_DATABASE_URL` não foi configurada. O pipeline deve falhar com uma explicação clara.

## Prioridade 2: segurança automatizada

Implementar o pipeline de segurança previsto nas issues correspondentes:

- auditoria de dependências de produção e desenvolvimento;
- análise estática, como CodeQL;
- detecção de segredos;
- análise da imagem do compose e da configuração (Hadolint/Trivy), hoje ausente do CI;
- DAST com OWASP ZAP;
- testes de contrato com Schemathesis;
- relatório e política para vulnerabilidades conhecidas.

Também é necessário revisar CORS, cookies e proteção CSRF para uma implantação em que frontend e API estejam em origens diferentes.

## Prioridade 3: cobertura e qualidade

- adicionar cobertura de testes e limites mínimos por workspace;
- reduzir testes dependentes de temporização e avisos de `act` no frontend;
- manter o catálogo de testes sincronizado com os IDs realmente presentes no código;
- evitar duplicidade de registro de routers;
- corrigir avisos de compatibilidade futura do PostgreSQL e do driver `pg`;
- garantir que artefatos locais de ferramentas não entrem no `format:check`.

## Prioridade 4: experiência e acessibilidade

A acessibilidade completa precisa ser retomada sobre os componentes atuais:

- navegação integral por teclado;
- foco visível e ordem de foco;
- menu móvel acessível;
- link para pular ao conteúdo;
- suporte a `prefers-reduced-motion`;
- contraste AA;
- testes automatizados com axe;
- validação manual com leitor de tela.

## Prioridade 5: operação e produção

- definir ambientes de homologação e produção;
- automatizar deploy da API e do frontend;
- aplicar migrations como etapa controlada;
- configurar storage privado e SMTP;
- centralizar logs, métricas e alertas;
- planejar backup e restauração do PostgreSQL;
- documentar rotação de segredos e resposta a incidentes.

## Limitações conhecidas

- `dev:mock` usa identidade e papéis de demonstração; não comprova segurança real;
- fotos externas podem ficar indisponíveis independentemente da aplicação;
- uploads, e-mail e jobs dependem das variáveis e serviços do ambiente;
- não há deploy ou monitoramento automático;
- acessibilidade completa ainda não foi certificada;
- testes existentes cobrem muitos ataques, mas não substituem revisão manual ou teste de invasão.

## Funcionalidades futuras ou de refinamento

- aprimorar recomendação e ranking com dados reais e métricas de qualidade;
- melhorar a experiência de seleção e troca entre múltiplas organizações;
- ampliar relatórios operacionais e de moderação;
- revisar textos e estados de todas as telas depois da estabilização do backend;
- consolidar telas administrativas que ainda existem somente como endpoints.

## Próximos passos recomendados

1. Corrigir e classificar todas as falhas da suíte.
2. Validar migrations em banco vazio e remover dependência do fallback para aprovação.
3. Exigir banco de teste no CI.
4. Implementar o pipeline de segurança.
5. Adicionar cobertura mínima.
6. Retomar acessibilidade.
7. Preparar homologação, observabilidade e deploy.

## Observação sobre documentos de gerência

Os documentos de gerência são mantidos separadamente. Este roadmap descreve apenas o estado técnico observado no repositório e não altera cronograma, orçamento, responsáveis ou artefatos gerenciais.
