# Relatório Final de Encerramento do Projeto AdotaPet

**Projeto:** AdotaPet — Sistema de Adoção de Pets  
**Período planejado:** 03/08/2026 a 30/11/2026  
**Patrocinador:** Prof. Diogo Mendonça  
**Gerente do projeto:** Pedro Pimentel Nunes  
**Equipe:** 7 alunos — 3 de PSW e 4 de GPTI  
**Data de encerramento:** 30/11/2026

---

## 1. Visão geral do projeto

O AdotaPet é uma plataforma web voltada à adoção responsável de animais. O projeto foi concebido para concentrar informações sobre pets, apoiar a busca e a avaliação de compatibilidade pelos adotantes e estruturar o processo de solicitação e acompanhamento da adoção.

O projeto também teve finalidade acadêmica, envolvendo as disciplinas de Programação Web (PSW) e Gerência de Projetos de TI (GPTI). A equipe de PSW ficou concentrada no desenvolvimento do produto, enquanto a equipe de GPTI atuou no planejamento, acompanhamento, controle do escopo, riscos e validação das entregas.

O objetivo de sucesso estabelecido no Termo de Abertura foi demonstrar os casos de uso previstos, com persistência, validação, autorização e tratamento dos principais erros, além de registrar limitações e lições aprendidas. O projeto não estabeleceu métricas de adoção real ou impacto social como critérios de sucesso.

---

## 2. Conferência do trabalho planejado

O encerramento deve verificar o trabalho previsto contra o que efetivamente foi desenvolvido. A documentação do projeto registra a evolução do escopo e identifica explicitamente as diferenças entre o planejado e o entregue.

### 2.1 Entregas principais

A branch de gerenciamento permite identificar entregas verificadas e pendências, mas não sustenta afirmar que todo o escopo previsto foi concluído.

Na branch de gerenciamento analisada, a entrega documentada é um **frontend React + TypeScript**, com API REST simulada por `json-server` e persistência em arquivo local. O repositório não comprova backend próprio, banco de dados real ou autenticação real. Entre os recursos documentados e implementados nessa versão estão:

- página inicial, catálogo, pesquisa, filtros, ordenação, paginação e detalhes dos pets;
- perfil do adotante e cálculo orientativo de compatibilidade;
- favoritos;
- questionário, validação e envio de solicitação fictícia;
- acompanhamento e cancelamento de solicitações conforme as regras implementadas;
- estados de carregamento, erro e vazio, página 404 e Error Boundary;
- componentes reutilizáveis, Tailwind CSS e formulários com react-hook-form e Zod;
- documentação técnica, manuais de instalação, operação e usuário;
- testes automatizados, lint, formatação, TypeScript strict e integração contínua.

O histórico do repositório menciona outros épicos e funcionalidades em desenvolvimento ou presentes em commits, mas isso não comprova que estejam incluídos na entrega funcional dessa branch. O próprio README e a visão geral delimitam o produto como frontend com API simulada.

### 2.2 Diferenças entre o plano e a entrega

A documentação de comparação entre o escopo prometido e o entregue registra algumas diferenças importantes:

- o frontend passou a consumir uma API REST simulada (`json-server`) com persistência em arquivo, em vez de manter todos os dados apenas em estado local; isso **não equivale a backend próprio**;
- a compatibilidade passou de seis para sete critérios, com inclusão do tempo disponível;
- a regra de cancelamento ficou mais restrita que a redação original do REQ-18: somente solicitações `Enviada` e `Em análise` podem ser canceladas;
- a acessibilidade recebeu uma implementação em PR, mas o PR foi revertido e o pacote completo não está na branch `dev`;
- chat, organizações, prontuário, notificações, avaliações e denúncias aparecem em registros de épicos/histórico, mas a visão geral dessa branch os lista como fora da entrega funcional. Não devem ser apresentados como entregas concluídas sem evidência de implementação e aceite.

Essas diferenças não devem ser ocultadas no encerramento. Elas representam evolução do produto e decisões tomadas durante o desenvolvimento.

---

## 3. Objetivo e critério de sucesso

O Termo de Abertura definiu como critério de sucesso a demonstração dos 17 casos de uso previstos e dos cenários de aceite, com dados fictícios persistidos, validações, autorização e tratamento dos principais erros. Entretanto, a documentação técnica da branch de gerenciamento descreve uma entrega de frontend com API simulada, sem backend próprio, banco real ou autenticação real. Portanto, não há evidência nessa branch de que o critério integral dos 17 casos de uso tenha sido atingido.

O Status Report 1 avaliou o M1 como **AMARELO**: cinco dos seis pacotes passaram na verificação, mas o pacote de demonstração formal e registro de aceite (1.4.6) não foi demonstrado. O Status Report 2 registrou situação geral vermelha para escopo e prazo, e o Status Report 3, com corte em 16/11/2026, manteve o M2 sem aceite confirmado.

Assim, para fins de encerramento formal:

- **Entrega técnica documentada:** frontend e fluxos prioritários apoiados por API simulada; não há comprovação nessa branch de backend próprio ou dos 17 casos de uso completos.
- **Limitações:** acessibilidade completa revertida; ausência de backend, banco e autenticação reais; pendências operacionais e de validação.
- **Aceite formal:** não confirmado nos documentos consultados; deve ser registrado pelo patrocinador.
- **Situação de sucesso:** há evidências de entregas parciais verificadas, mas a documentação disponível não sustenta afirmar que todo o critério de sucesso do Termo de Abertura foi cumprido.

---

## 4. Transição para a operação

O projeto foi desenvolvido como uma solução acadêmica. Portanto, a transição deve considerar a diferença entre entregar o produto para demonstração e colocá-lo em operação real.

A documentação dessa branch apresenta instruções para executar localmente o frontend e a API simulada. O comando recomendado é `npm run dev:mock`, que inicia Vite e `json-server`; também é possível iniciar os dois processos separadamente (`npm run dev` e `npm run mock`). Os dados de demonstração são mantidos em `mock-server/db.json`, inicializado a partir de `db.seed.json`.

O Status Report 3 e a ata de 16/11 reafirmam que, no snapshot analisado, o produto continuava no nível frontend/API simulada, sem backend, banco de dados ou autenticação reais. A documentação não comprova implantação em produção.

A operação em ambiente real, entretanto, não fazia parte do escopo original. O próprio projeto registra que uma utilização real exigiria requisitos adicionais de segurança, privacidade, infraestrutura, operação e aprovação.

### Responsabilidade pós-projeto

A manutenção e operação do sistema não devem ser consideradas automaticamente como responsabilidade da equipe acadêmica após o encerramento. Caso o sistema venha a ser utilizado em um ambiente real, deverá ser definido um responsável pela operação, suporte, infraestrutura, segurança e tratamento de incidentes.

---

## 5. Aceite formal e pendências

O aceite formal deve identificar claramente o que foi entregue e quais itens permanecem pendentes.

### 5.1 Entregas técnicas documentadas

Considerando a documentação da branch analisada, destacam-se como entregas técnicas documentadas:

- frontend React + TypeScript;
- API REST simulada com `json-server` e persistência local em arquivo;
- catálogo, busca, filtros, ordenação e detalhes de pets;
- perfil, compatibilidade orientativa e favoritos;
- questionário e envio de solicitações fictícias;
- acompanhamento e cancelamento dentro das regras implementadas;
- testes automatizados, lint, formatação, checagem de tipos e CI;
- documentação técnica e manuais.

Esses itens são entregas técnicas documentadas, não um registro de aceite formal. Backend próprio, banco real, autenticação real e os fluxos adicionais listados como fora do escopo na visão geral não devem ser contabilizados como entregues com base apenas nessa branch.

### 5.2 Pendências

| Pendência | Situação |
| --- | --- |
| Backend próprio, banco de dados real e autenticação real | Não constam como entregues na branch analisada |
| Demonstração formal e aceite do M1 | Status Report 1: pacote 1.4.6 não demonstrado |
| Integração e aceite do M2 | Status Report 3: não confirmados no corte de 16/11 |
| Acessibilidade completa | Implementação revertida; precisa ser retomada e validada |
| Correção operacional do comando `npm run dev:mock` no Windows | Q-01 no Status Report 1; execução alternativa dos serviços foi usada na verificação |
| Correção editorial da mensagem de compatibilidade | Q-02 no Status Report 1 |
| Decisão formal sobre CR-01 (buscas salvas) | Pendente no Status Report 3; baseline v1.0 permanece |
| Classificação e aprovação de CR-02 (chat, avaliações/denúncias, notificações e outros itens do histórico) | Pendente de rastreabilidade e decisão formal |
| Execução e registro da suíte completa no estado final | Ata de 16/11 informa que a suíte não foi executada naquele checkout por ausência de `node_modules`; precisa de evidência posterior |
| Aceite formal do patrocinador | Não confirmado nos documentos consultados |
| Arquivamento formal dos documentos | Deve ser realizado pela equipe de gestão |

Uma pendência não deve ser registrada como concluída apenas porque existe uma funcionalidade relacionada no código. Cada pendência precisa possuir responsável e tratamento definido.

---

## 6. Desempenho final

O encerramento deve comparar planejamento e realização, registrando não apenas números, mas também as causas dos desvios.

### 6.1 Prazo

O planejamento estabeleceu 12 semanas letivas efetivas, entre 03/08/2026 e 30/11/2026.

Os marcos principais foram:

- **M1:** frontend dos fluxos prioritários com serviços simulados;
- **M2:** sistema integrado ao backend próprio, com demonstração final e aceite de GPTI previsto para 30/11/2026.

O cronograma foi ajustado durante o projeto em função do calendário acadêmico e das semanas sem aula. A documentação mantém o período de 03/08 a 30/11 como horizonte do projeto.

**Desempenho:** o Status Report 1 registrou pendência de demonstração/aceite formal do M1. O Status Report 2, com corte em 01/11, indicou previsão operacional de 16/11 para PSW, seis dias após a baseline de 10/11. O Status Report 3, com corte em 16/11, ainda não confirmou conclusão nem aceite PSW e não registrou replanejamento formal. A previsão de GPTI permaneceu em 30/11.

**Causa dos ajustes:** os relatórios apontam integração técnica, capacidade disponível, evolução de escopo e pendências de validação como fatores relevantes. O cronograma e os marcos devem ser avaliados com base nesses registros, sem afirmar conclusão de M2 antes de haver evidência.

### 6.2 Custo

O planejamento registrou valores econômicos simulados, sem representar salários ou desembolsos reais.

A linha de base v1.0 registrada nos Status Reports 2 e 3 foi definida em:

- 216 horas de atividades (144 h PSW + 72 h GPTI);
- 56 horas de contingência (32 h técnicas + 24 h de gestão);
- 272 horas como esforço máximo planejado incluindo contingência;
- R$ 6.800,00 de linha de base com contingência, à taxa econômica simulada de R$ 25/h;
- R$ 476,00 de reserva gerencial (7%), fora da linha de base.

Os relatórios distinguem esses valores simulados de remuneração ou desembolso real.

Não houve remuneração dos estudantes. Portanto, o desembolso efetivo previsto para pagamento à equipe foi de **R$ 0,00**.

**Desempenho:** no Status Report 3, os números adicionais são explicitamente identificados como cenário didático simulado, não como apontamento real: AC acumulado de 252 h; EV de 16 h; PV de 200 h; previsão bottom-up de 296 h, 24 h acima do BAC com contingência; custo econômico previsto de R$ 7.400,00. O relatório informa que 16 h de contingência teriam sido utilizadas no cenário. Esses valores só devem ser apresentados como simulação gerencial, não como medição comprovada.

### 6.3 Escopo

A documentação de comparação entre escopo prometido e entregue confirma diferenças no frontend: API simulada com persistência em arquivo, sete critérios de compatibilidade em vez de seis e regra de cancelamento mais restrita. O documento também registra que acessibilidade completa foi revertida.

Embora o histórico e os épicos mencionem organizações, chat, etapas de adoção, acompanhamento pós-adoção, prontuário, notificações, avaliações e denúncias, a visão geral da branch lista esses módulos como fora da entrega funcional. O Status Report 3 trata parte desses itens como potenciais ampliações sujeitas à classificação de mudança (CR-02).

**Desempenho:** houve evolução do frontend e registro de funcionalidades adicionais no histórico, mas não há base para contabilizar todos esses módulos como entregues e aceitos.

**Causa:** evolução incremental e inclusão de itens no histórico/épicos sem evidência suficiente de rastreabilidade e aceite formal.

### 6.4 Qualidade

A estrutura de qualidade documentada inclui ESLint, Prettier, TypeScript em modo `strict`, Vitest, Testing Library, testes da API simulada, teste de contrato com schemas Zod e CI para lint, formatação, tipos, testes e build.

O documento `docs/qualidade-e-ci.md` registra **169 testes em 24 arquivos, todos passando na branch `refact/dependencies-docs`, em 05/10/2026**. Esse resultado é histórico e não comprova a aprovação da suíte no estado final. A ata e o Status Report 3 informam que, no checkout analisado em 16/11, a suíte não foi executada por ausência de `node_modules`. Portanto, o resultado final dos testes precisa ser confirmado por uma execução datada e anexada ao encerramento.

O CI é de validação: o workflow não realiza deploy automático.

**Desempenho:** havia uma base consistente de qualidade automatizada, mas não há, nos documentos consultados, comprovação da execução completa da suíte no estado final.

### 6.5 Recursos

A equipe foi formada por sete alunos:

- 3 de PSW;
- 4 de GPTI.

A divisão de responsabilidades foi coerente com o plano: PSW concentrou-se no desenvolvimento e GPTI na gestão, acompanhamento, controle e validação.

A equipe também utilizou ferramentas e infraestrutura disponíveis aos participantes, sem previsão de contratação externa.

### 6.6 Comunicação e partes interessadas

O projeto estabeleceu o Prof. Diogo Mendonça como patrocinador e previu acompanhamento por meio das entregas, marcos e apresentações.

A equipe de GPTI ficou responsável por acompanhar progresso, escopo, riscos e marcos.

O processo de desenvolvimento utilizou issues, pull requests, branches e CI, com histórico técnico documentado. A ata `EQUIPE_GERENCIA/ata-fornecida.md` registra acompanhamento assíncrono pelo WhatsApp em 04/11, 12/11 e 16/11, com participação reportada dos sete integrantes. Essa ata é evidência declaratória de acompanhamento interno, não lista de presença institucional nem comprovação de horas ou entregas individuais.

A mesma ata registra pedidos ao patrocinador em 09/11 e 16/11 sem recebimento ou resposta confirmados. O Status Report 3 mantém a decisão da CR-01 e o aceite do marco pendentes; o silêncio não foi tratado como aprovação.

**Desempenho:** há registros de comunicação interna e histórico técnico, mas a confirmação institucional do patrocinador e o aceite formal não estão comprovados.

### 6.7 Riscos

Os Status Reports 2 e 3 destacam, entre outros, os riscos RT01 (integração/entrega técnica), RT03 (capacidade e prazo) e RG02 (mudanças/escopo). No corte de 16/11, os três permaneciam em acompanhamento, sem evidência suficiente para medir a eficácia das respostas. A ata também registra que a integração, a execução de testes, a capacidade e a decisão sobre CR-01 continuavam como pontos de atenção.

**Desempenho:** os riscos foram identificados e acompanhados, mas não se deve declarar sua mitigação concluída sem evidência de fechamento ou de eficácia.

---

### 6.8 Governança, mudanças e engajamento

Os registros de gerenciamento acrescentam pontos importantes ao encerramento:

- **Status Report 1 (corte em 06/10):** situação geral AMARELA; cinco dos seis pacotes do M1 passaram na verificação, mas o pacote 1.4.6 — demonstração do marco e registro de aceite/ciência do patrocinador — não foi demonstrado. O relatório recomenda não aceitar formalmente o conjunto do M1 até esclarecer essa lacuna.
- **Status Report 2 (corte em 01/11):** escopo e prazo em situação VERMELHA; a previsão operacional para PSW era 16/11, seis dias após a baseline de 10/11. As 193 h informadas cobriam somente 07/10 a 01/11, sem permitir inventar esforço acumulado anterior.
- **Status Report 3 (corte em 16/11):** o M2 ainda não tinha aceite confirmado; a CR-01 permanecia sem resposta formal do patrocinador e a baseline v1.0 continuava vigente. O relatório classifica escopo, prazo, custo/esforço, qualidade e mudanças como VERMELHO, engajamento e comunicação como AMARELO.
- **CR-01:** solicitação de buscas salvas com persistência local. O pedido foi reportado como enviado em 09/11 e reiterado em 16/11, sem recebimento ou aprovação formal confirmados. O Status Report 3 apresenta 3,75 h e R$ 93,75 como valoração simulada, não como desembolso.
- **CR-02:** chat, avaliações/denúncias, notificações e outros itens do histórico Git aparecem com classificação pendente. A documentação recomenda mapear cada item à EAP e abrir solicitação de mudança quando alterar baseline.
- **Engajamento:** a ata informa participação reportada dos sete integrantes nas conversas assíncronas de 04/11, 12/11 e 16/11 pelo WhatsApp. Isso não equivale a presença institucional, comprovação de horas ou aceite do patrocinador.

Os dados de esforço e previsão do Status Report 3 — incluindo AC de 252 h, ETC de 44 h, EAC de 296 h e custo econômico previsto de R$ 7.400,00 — são explicitamente identificados no próprio relatório como **cenário didático simulado**. Não devem ser apresentados como medições reais. O cenário simulado aponta EAC 24 h acima do BAC com contingência de 272 h.

---

## 7. Lições aprendidas

As lições aprendidas devem registrar fato, causa, resolução e uso futuro. Para o AdotaPet, destacam-se as seguintes.

### Lição 1 — Fixar contratos antes da integração

**Fato:** o frontend passou a consumir uma API simulada antes da implementação completa do backend.

**Causa:** a equipe precisava desenvolver e validar os fluxos de forma incremental, reduzindo a dependência entre as equipes.

**Resolução:** foi criado um contrato de API e o frontend passou a consumir o `json-server`, mantendo a camada de comunicação separada da interface.

**Resultado:** o contrato e a separação facilitaram a evolução e a verificação do frontend, mas a branch analisada ainda não comprova a substituição do mock por uma API própria.

**Uso futuro:** projetos semelhantes devem definir contratos e schemas cedo, principalmente quando frontend e backend são desenvolvidos por pessoas ou equipes diferentes.

### Lição 2 — Testes devem acompanhar mudanças de contrato

**Fato:** a integração entre os componentes revelou problemas que não apareciam apenas durante o desenvolvimento isolado.

**Causa:** mudanças simultâneas em diferentes partes do sistema aumentavam a possibilidade de divergência entre respostas e expectativas.

**Resolução:** foram adotados testes de contrato, testes automatizados e validações com schemas Zod.

**Resultado:** um bug real foi identificado durante a integração.

**Uso futuro:** toda alteração relevante de contrato deve atualizar o teste correspondente e possuir uma validação que falhe quando o comportamento esperado for removido.

### Lição 3 — Evolução de escopo precisa ser registrada

**Fato:** o histórico Git registra commits e épicos relacionados a funcionalidades adicionais, enquanto a visão geral da branch delimita várias delas como fora da entrega funcional.

**Causa:** houve evolução e discussão de escopo durante o desenvolvimento, sem que toda atividade registrada no histórico correspondesse a um pacote entregue e aceito.

**Resolução:** os Status Reports 2 e 3 passaram a tratar CR-01 e CR-02 como mudanças que exigiam decisão e rastreabilidade formal.

**Resultado:** ficou explícita a necessidade de distinguir código presente no histórico, funcionalidade demonstrável, item previsto na EAP e mudança formalmente aprovada.

**Uso futuro:** novas funcionalidades devem ser avaliadas formalmente quanto ao impacto em prazo, custo, riscos e critérios de aceite antes de serem incorporadas.

### Lição 4 — Qualidade precisa ser verificada no estado final

**Fato:** a documentação registra que build e typecheck passaram, mas a suíte completa ainda apresentava falhas na última revisão documental.

**Causa:** a evolução do backend e das integrações aumentou a quantidade de cenários e dependências que precisam ser validados em conjunto.

**Resolução:** o projeto estruturou uma bateria de verificações locais e um pipeline de CI.

**Resultado:** existe uma estrutura de qualidade, mas a aprovação final depende da execução e registro dos resultados no estado entregue.

**Uso futuro:** o encerramento deve incluir uma execução final da suíte completa, com registro objetivo dos resultados e tratamento das falhas.

### Lição 5 — Documentação operacional é parte da entrega

**Fato:** o projeto passou a possuir manuais de instalação, operação e uso.

**Causa:** a aplicação tornou-se tecnicamente mais complexa e passou a exigir API, banco, autenticação, storage e outros serviços.

**Resolução:** foram documentados os modos de execução, variáveis, Docker, banco, testes e diagnóstico.

**Resultado:** uma nova equipe consegue compreender melhor como executar e manter o projeto.

**Uso futuro:** documentação operacional deve ser atualizada junto com mudanças arquiteturais e não somente no final do projeto.

---

## 8. Liberação de recursos e encerramento administrativo

Como se trata de um projeto acadêmico, os recursos humanos pertencem ao contexto das disciplinas e não a uma operação permanente do produto.

Após o aceite:

- os integrantes podem ser liberados do projeto;
- o esforço da equipe deixa de ser contabilizado como atividade do projeto;
- documentos e registros devem ser arquivados;
- eventuais pendências devem possuir responsável e prazo;
- decisões sobre continuidade do produto devem ser tratadas como novo trabalho ou nova fase.

Não foram identificados fornecedores externos ou contratos comerciais como parte do escopo do projeto.

---

## 9. Arquivamento

Para permitir que uma próxima equipe compreenda o projeto sem depender de explicações informais, o arquivo final deve conter, no mínimo:

- Termo de Abertura em sua versão final;
- Plano de Projeto;
- Dicionário da EAP;
- Caso de Negócio;
- cronograma e linha de base;
- registros de riscos;
- registros de mudanças;
- registros de questões;
- evidências de testes;
- documentação de instalação e operação;
- manual do usuário;
- documentação técnica;
- comparação entre escopo prometido e entregue;
- registro de aceite;
- lições aprendidas;
- último relatório de status;
- versão final do código entregue.

O critério de qualidade do arquivamento é que uma próxima equipe consiga localizar os documentos e compreender o estado do projeto sem precisar perguntar aos integrantes originais.

---

## 10. Termo de encerramento — síntese executiva

### Aceite

A branch de gerenciamento comprova uma entrega de frontend com API simulada e fluxos prioritários verificados em parte. Ela não comprova backend próprio, banco real, autenticação real nem aceite formal integral dos marcos. O Status Report 1 não recomenda o aceite do conjunto do M1 sem esclarecer o pacote 1.4.6; o Status Report 3 não confirma o aceite do M2 no corte de 16/11.

O aceite final deve ser registrado pelo patrocinador, acompanhado da relação de pendências e de evidências posteriores a 16/11, caso existam.

### Desempenho

O horizonte acadêmico planejado vai até 30/11/2026, mas os documentos de gerenciamento incluídos no ZIP chegam ao corte de 16/11. Nesse corte, o marco PSW permanecia sem aceite confirmado e havia previsão de atraso. Os valores de horas e custos do Status Report 3 são cenários simulados, sem desembolso real.

### Lições

As principais lições foram a importância de contratos bem definidos, testes de integração e contrato, controle formal de mudanças, validação final da qualidade e documentação operacional.

### Arquivo

Os documentos de gestão e técnicos estão organizados no repositório do projeto, incluindo Termo de Abertura, Plano de Projeto, EAP, documentação técnica, testes, manuais e registros da evolução.

---

## 11. Conclusão

A documentação da equipe de gerenciamento complementa o relatório ao mostrar que o estado registrado até 16/11/2026 era mais restrito do que algumas afirmações da versão original deste documento. A branch analisada descreve frontend React + TypeScript com API simulada e persistência em arquivo; não sustenta afirmar que backend próprio, banco real, autenticação real ou todos os módulos adicionais tenham sido entregues.

Os relatórios de status também mostram pendências relevantes de governança: demonstração/aceite do M1 não comprovados no Status Report 1, previsão de atraso e ausência de aceite do M2 no Status Report 3, CR-01 sem decisão formal e CR-02 sem classificação concluída. O Status Report 3 inclui estimativas de esforço e custo explicitamente simuladas, que devem permanecer identificadas como tais.

Para o encerramento formal, devem permanecer separadas três situações: **o que foi implementado e verificado tecnicamente, o que permanece pendente e o que foi formalmente aceito pelo patrocinador**. Como o ZIP não contém evidências posteriores ao corte de 16/11 que comprovem a conclusão dessas pendências, elas não foram marcadas como resolvidas nesta revisão.

---

## 12. Referências internas do projeto

- Termo de Abertura do Projeto — `EQUIPE_GERENCIA/termo-de-abertura-adotapet.md`
- Plano de Projeto — `EQUIPE_GERENCIA/plano-de-projeto-adotapet.md`
- Dicionário da EAP — `EQUIPE_GERENCIA/dicionario-eap-adotapet.md`
- Caso de Negócio — `EQUIPE_GERENCIA/business-case-final-adotapet.md`
- Ata de acompanhamento — `EQUIPE_GERENCIA/ata-fornecida.md`
- Status Reports 1, 2 e 3 — `EQUIPE_GERENCIA/status-report-1-marco-1.md`, `status-report-2-marco-2.md` e `status-report-3-marco-3.md`
- Escopo prometido x entregue — `docs/escopo-prometido-vs-entregue.md`
- Visão geral — `docs/visao-geral.md`
- Qualidade, testes e CI — `docs/qualidade-e-ci.md`
- Histórico — `docs/historico.md`
- Manual de instalação — `docs/manual-de-instalacao.md`
- Manual de operação — `docs/manual-de-operacao.md`

---

## 13. Checklist de encerramento

- [x] Conferência do escopo e das entregas documentadas
- [x] Comparação entre planejado e entregue
- [x] Registro das principais diferenças de escopo
- [x] Avaliação de prazo
- [x] Avaliação de custo
- [x] Avaliação de qualidade
- [x] Avaliação de recursos
- [x] Avaliação de comunicação e stakeholders
- [x] Avaliação dos principais riscos
- [x] Registro de lições aprendidas
- [x] Identificação das pendências
- [x] Definição do conteúdo necessário para arquivamento
- [ ] Registrar evidência posterior a 16/11 da conclusão técnica e da integração prevista para o M2
- [ ] Registrar o resultado da execução final da suíte completa de testes
- [ ] Registrar decisão formal sobre CR-01 e classificação/aprovação de CR-02
- [ ] Registrar o aceite formal do patrocinador
- [ ] Registrar a liberação formal da equipe
- [ ] Arquivar a versão final dos documentos
