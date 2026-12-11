# AV2 de GPTI

Repositório: https://github.com/Vinicius-D-Lima/Adota-Pet, branch `equipe-gerencia`.

A nota abaixo soma os três relatórios e o termo de encerramento. A nota é do grupo. A branch lida é a do link enviado no Teams.

| Aluno | Nota |
| --- | ---: |
| Tamires Barbosa dos Santos | 64/100 |
| Pedro Pimentel Nunes | 64/100 |
| Beatriz Cardoso Abdias | 64/100 |
| Ana Isabel Matias da Silva Basilio | 64/100 |

| Relatório | Arquivo | Nota |
| --- | --- | ---: |
| Status Report 1 | `EQUIPE_GERENCIA/status-report-1-marco-1.md` | 24/25 |
| Status Report 2 | `EQUIPE_GERENCIA/status-report-2-marco-2.md` | 21/25 |
| Status Report 3 | `EQUIPE_GERENCIA/status-report-3-marco-3.md` | 13/25 |
| Termo de encerramento | `EQUIPE_GERENCIA/Relatorio_Final_Encerramento_AdotaPet_revisado.md` | 6/25 |

## Status Report 1 — 24/25

**O que custou pontos.** Requisitos, 1 ponto. A matriz da seção 3 mostra que REQ-13 a REQ-15 (favoritos, compatibilidade, questionário e solicitação) só estão ligados a 1.5–1.6 no plano. Mas esses requisitos foram exatamente o que vocês demonstraram nos pacotes 1.4.2 e 1.4.3. O relatório aponta a lacuna e abre a Q-04, mas não fecha. Para ficar certo, a matriz do marco 1 deveria ligar esses requisitos aos pacotes 1.4.2 e 1.4.3, marcando que só a parte de interface foi verificada e que a persistência fica para o marco 2. Se isso mudar a linha de base, o caminho é pedir a mudança.

**O que ficou bom.** O relatório separa a data de corte (06/10) da data da verificação (12/10) e fixa o snapshot verificado. A situação amarela vem com o fato e com a recomendação: não aceitar o conjunto do M1 enquanto o 1.4.6 estiver sem registro. Vocês rodaram o software numa instalação limpa (filtro "Gato" com 4 resultados, `POST /requests` com 201 e `SOL-1043`, erro 500 simulado), olharam o código (lint, typecheck, build e `format:check`) e registraram até a falha do `npm run dev:mock` no Windows.

**Para melhorar.** Na seção 4, os donos das questões aparecem como "PSW-2" e "GPTI-3", com o rótulo "dono proposto". O plano não diz quem são essas pessoas. Ponham o nome. A seção 2 cita um "Relatório de verificação do escopo" (`rel-verificacao-escopo-marco-1.md`) que não está no repositório, e o link da linha de base aponta para `plano-de-projeto-adotapet (2).md`, que também não existe. Link quebrado tira a força da evidência. Por fim, digam se a avaliação de vocês bate com a correção de PSW do marco 1, e expliquem o motivo quando não bater.

## Status Report 2 — 21/25

**O que custou pontos.** Custo, 4 pontos. Na seção 6.1 o custo real por atividade está marcado como "provisório e parcialmente conciliado". Na seção 7, VC, IDC e ENT ficam como "Não determinável", porque as horas anteriores a 07/10 não foram recuperadas. O esforço restante de 47,5 h fica "sujeito a reconciliação", e várias atividades ficam como "não estimado". Na aula de 26/10 foi dito o que fazer com as horas não medidas até a AV1: assumir o planejado e dizer isso no texto. Com isso o custo real acumulado sai, e com ele VC, IDC e ENT com a conta. Também era preciso estimar o restante de cada atividade, mesmo que de forma aproximada, em vez de deixar "não estimado".

**O que ficou bom.** A regra 0/100 está escrita e aplicada atividade por atividade. Só D02 e G01 recebem VA (16 h), e o VPr e o IDP vêm com fórmula. A seção 8 mostra com números que o restante da PSW (23,5 h) não cabe nas 15 h disponíveis até 09/11. A seção 10 dá ao patrocinador três opções, cada uma com o efeito em horas e no prazo.

**Para melhorar.** Na seção 5.2 o responsável de cada atividade é "PSW" ou "GPTI". Ponham a pessoa. O semáforo aparece só na visão geral (seção 3). Coloquem o semáforo também em cada atividade, com o motivo quando estiver vermelho. O VP aparece como faixa (161–176 h). Fixem o calendário e deem um número só, para que o índice seja um número só.

## Status Report 3 — 13/25

**O que custou pontos.** Escopo, prazo e custo, 5 pontos. A seção 1 diz que é um "cenário didático simulado". As horas anteriores a 07/10 (35 h), as horas de 02 a 16/11 (24 h), o VP de 200 h, o consumo de contingência e a previsão de 296 h são "hipóteses fictícias". Por isso, as contas da seção 7 (custo real de 252 h, IDC de 0,06, ENT de 296 h) não medem o projeto. A transparência de vocês foi correta: o relatório não esconde que os números são inventados. Mas a regra dada em aula vale nos dois sentidos. Dado inventado pesa na nota. E, para o que não foi medido até a AV1, a regra é assumir o planejado e dizer isso no texto. Para as horas de 02 a 16/11, o caminho era o apontamento real da equipe. Ficaram com crédito a qualidade (seção 5.1: suíte não executada, produto ainda sem backend) e a ficha da CR-01 no Anexo A, com motivo, impacto e pedido ao patrocinador.

Partes interessadas, 1 ponto. A seção 3.1 marca todos os integrantes como "Engajamento reportado". Para Pedro, Beatriz e Tamires, a única evidência é a ata do WhatsApp, sem commit nem entrega própria no período. O plano de ação da seção 3.2 também fica "no cenário", sem prova de que foi executado. Comunicações, 3 pontos. A ata registra que os três acompanhamentos (04, 12 e 16/11) foram conversas no WhatsApp. As mensagens ao patrocinador de 09 e 16/11 também foram pelo WhatsApp, e o recebimento não foi confirmado. O envio por e-mail institucional aparece só como plano para 17/11. WhatsApp não prova comunicação. Uma ata de reunião ou uma mensagem enviada por e-mail ou Teams prova. Riscos, 3 pontos. Na seção 6, as respostas executadas e as horas de contingência consumidas (RT01 2 h, RT03 6 h, RG02 4 h etc.) vêm todas "no cenário". O próprio texto diz que são "hipóteses criadas exclusivamente para este exercício". Resposta executada precisa de evidência de que aconteceu.

**O que ficou bom.** A matriz da seção 3.1 compara a posição planejada com a observada, e o patrocinador aparece sem resposta. Vocês não trataram o silêncio do patrocinador como aprovação. A tabela de riscos tem a estrutura certa: estado (em aberto, ocorreu, fechado), resposta, eficácia e contingência pelo nome de cada risco.

**Para melhorar.** Fechem a seção de riscos com a situação geral de risco e os riscos novos do período. O revert de cadastro e as funcionalidades fora da EAP (CR-02) eram candidatos. O Anexo A diz que as buscas salvas constam do commit `0aa9ba5` de 03/11. Elas já estavam no repositório em 07/10 (`b39f3dc`) e no PR #90 de 31/10. Usem a primeira evidência. Assim a mudança aparece com a data em que entrou.

## Termo de encerramento — 6/25

O arquivo está em `EQUIPE_GERENCIA/Relatorio_Final_Encerramento_AdotaPet_revisado.md`, na branch `equipe-gerencia`.

Verificação das portas. Lições aprendidas: presentes, na seção 7, com cinco lições. Campo de assinatura do patrocinador: ausente. A seção 10, "Aceite", diz que "O aceite final deve ser registrado pelo patrocinador". O arquivo termina com um checklist em que o item "- [ ] Registrar o aceite formal do patrocinador" está desmarcado. Nenhum dos dois é um campo para o patrocinador assinar. O campo pode ficar em branco, mas precisa existir e dizer que é a assinatura do patrocinador. A falta dele custa 5 pontos. São 4 pontos do termo de abertura, 3 das seis áreas, 0 do que ficou de fora, 2 de desempenho e arquivo e 2 de lições, 11 no total, menos os 5 do campo de assinatura.

**O que custou pontos.**

- **Campo de assinatura (5 pontos).** O termo não tem o campo para o patrocinador assinar, pedido na aula de 16/11.
- **Termo de abertura (1 ponto).** A seção 3 retoma o critério de sucesso e diz que ele não foi atingido, mas não diz por quê.
- **Seis áreas (3 pontos).** RT01, RT03 e RG02 terminam "em acompanhamento", e risco aberto no termo não está encerrado (2 pontos). Qualidade e comunicação não dão a causa do que ficou pendente (1 ponto).
- **O que ficou de fora (4 pontos).** A seção 5.2 é uma lista de pendências. Nenhum item saiu por solicitação de mudança, e o termo não cancela nenhum registrando a condição e a causa.
- **Desempenho e arquivo (3 pontos).** O prazo traz a causa dos ajustes, mas os números de custo vêm do cenário simulado do Status Report 3. O arquivo (seção 9) é uma lista do que "deve conter", sem links e com "Arquivar a versão final dos documentos" desmarcado.
- **Lições (3 pontos).** A Lição 3 parte de um fato do grupo e ensina. As Lições 4 e 5 falam de suíte com falhas, Docker, banco, autenticação e storage, que o próprio termo diz não existirem na branch. As Lições 1 e 2 não têm data nem fato concreto.

**O que ficou bom.** O termo declara a branch que analisou. A seção 3 diz que o critério de sucesso (17 casos de uso com persistência e autorização) não foi atingido. As seções 5.2 e 6 não contam como entregue o que não tem evidência.

**Para melhorar.** No critério de sucesso (seção 3), deem a causa de não ter sido atingido, e não apenas a falta de evidência na branch. Nas seis áreas (seção 6), deem a causa também em qualidade e em comunicação. Encerrem os riscos: RT01, RT03 e RG02 terminam "em acompanhamento", e risco aberto no termo não está encerrado. O que ficou de fora (backend, banco, autenticação, acessibilidade, na seção 5.2) tem que sair por solicitação de mudança, ou o termo cancela e registra a condição e a causa. Uma lista de pendências não basta. Em desempenho, os números de custo vêm do cenário simulado do Status Report 3, e o arquivo (seção 9) é uma lista do que "deve conter", com "Arquivar a versão final dos documentos" desmarcado. Atualizem os documentos vivos e ponham os links no GitHub. Nas lições, a Lição 3 é do grupo e ensina. Já as Lições 4 e 5 falam de falhas da suíte, Docker, banco, autenticação e storage, coisas que o próprio termo diz não existirem na branch. Cada lição precisa partir de um fato do projeto de vocês.

**Conferência com o código.** O termo afirma que não há backend próprio, banco de dados nem autenticação reais. Isso vale para a branch `equipe-gerencia`, que parou em 14/11. A `main` do repositório tem API Express, PostgreSQL com Prisma e autenticação desde 20/11 (commit `37fb985`), antes da data do termo (30/11). O relatório de encerramento descreve o produto entregue: antes de fechar o texto, confiram a branch em que o desenvolvimento está e informem o commit avaliado. Os comentários acima sobre backend, banco e autenticação consideram o que o termo diz da branch `equipe-gerencia`.
