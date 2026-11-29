# Manual do usuário

Guia do AdotaPet para adotantes e para pessoas ou instituições que divulgam animais. O comportamento de algumas telas depende do tipo de conta e das permissões recebidas.

## 1. Acessar o sistema

Abra o endereço fornecido pela equipe. Em desenvolvimento local, use <http://localhost:5173>.

Na aplicação real:

- **Entrar:** use e-mail e senha em `/entrar`;
- **Criar conta:** escolha o tipo de conta e preencha os dados obrigatórios;
- **Sair:** encerra a sessão atual e invalida o refresh correspondente.

No modo `dev:mock`, o projeto pode apresentar contas prontas para demonstração. Essas contas não representam autenticação real.

## 2. Tipos de conta

### Adotante

Usa o sistema para encontrar pets, favoritar, comparar compatibilidade, enviar solicitações e acompanhar adoções.

Na criação da conta, os dados pessoais obrigatórios são informados de uma vez. Preferências, rotina, experiência e detalhes da moradia podem ser completados depois, mas são necessários antes de avançar no teste de compatibilidade e na solicitação, conforme as regras da tela.

### Responsável por pets

Usa a área da organização para divulgar animais e acompanhar candidatos. O responsável escolhe uma forma de identificação:

- **Pessoa física/protetor independente:** informa CPF e dados pessoais;
- **Pessoa jurídica/instituição:** informa CNPJ e dados institucionais.

Uma pessoa pode participar de mais de uma organização por convite. As ações disponíveis dependem do papel recebido em cada organização.

## 3. Navegação do adotante

O menu apresenta, conforme a sessão:

- Início;
- Encontrar pets;
- Favoritos;
- Minhas buscas;
- Minhas solicitações;
- Minhas adoções;
- Notificações;
- Meu perfil.

Contadores e opções podem mudar conforme favoritos, solicitações e notificações.

## 4. Perfil do adotante

Em **Meu perfil**, é possível manter:

- nome, CPF, nascimento, e-mail, telefone, CEP e endereço;
- tipo de moradia e área externa;
- tempo disponível e nível de atividade;
- presença de crianças e outros animais;
- experiência com pets e disponibilidade para cuidados especiais;
- preferência de espécie e porte.

CPF, telefone e CEP aceitam somente os dígitos válidos previstos pelo formulário, mesmo quando uma máscara é exibida. O percentual de completude e a lista lateral indicam o que falta. Nome e iniciais exibidos no cabeçalho só mudam depois de salvar.

Os dados do perfil não são enviados automaticamente para organizações. Eles são usados conforme o fluxo de solicitação e as regras de privacidade da aplicação.

## 5. Encontrar e favoritar pets

Em **Encontrar pets**, é possível:

- buscar por texto;
- filtrar por espécie, porte, sexo e cidade;
- ordenar os resultados;
- carregar páginas adicionais;
- aplicar preferências do perfil;
- abrir os detalhes de um pet;
- marcar ou remover um favorito.

Os filtros ficam na URL. Assim, o navegador pode voltar à busca anterior sem perder os parâmetros.

Favoritar ou abrir o fluxo de adoção exige uma conta. Se não houver sessão, o sistema direciona para criação de conta ou login e retorna ao fluxo quando aplicável.

## 6. Conhecer o pet e o prontuário público

A página do pet reúne fotos, história, características, necessidades, cidade e responsável. Os indicadores de vacinação, castração e cuidados especiais são derivados do prontuário, não editados manualmente.

A visão pública do prontuário pode mostrar vacinação, castração e condições de saúde permitidas. Anexos, exames e observações privadas só ficam disponíveis a pessoas autorizadas.

## 7. Compatibilidade

A compatibilidade compara o perfil do adotante com as necessidades do animal. O resultado inclui percentual, classificação, pontos favoráveis e pontos de atenção.

O cálculo é orientativo e não garante aprovação. Para continuar, o adotante precisa estar autenticado e preencher os dados exigidos pelo fluxo.

## 8. Questionário e solicitação

O questionário pede motivação, rotina, tempo em que o pet ficaria sozinho, adaptação, ciência dos custos e compromisso com o bem-estar.

Antes do envio, o sistema valida os dados com Zod. Erros aparecem próximos aos campos. Ao enviar:

- o botão é bloqueado para evitar clique duplo;
- uma solicitação ativa duplicada para o mesmo adotante e pet é rejeitada;
- um pet indisponível não aceita nova solicitação;
- perfil insuficiente recebe orientação para completar os campos faltantes.

Depois do sucesso, a confirmação exibe o identificador da solicitação.

## 9. Acompanhar solicitações

Em **Minhas solicitações**, os pedidos são separados por estágio. Selecione o estágio desejado para reduzir a lista.

Cada solicitação pode apresentar:

- pet e organização;
- data e estado atual;
- entrevista ou visita proposta;
- conversa associada;
- ações permitidas naquele estado.

O cancelamento só aparece quando a máquina de estados permite. Estados finais não podem ser alterados livremente.

## 10. Adoções e acompanhamento

Em **Minhas adoções**, o adotante consulta as adoções vinculadas à própria conta. O detalhe pode incluir plano de acompanhamento e check-ins.

Quando o fluxo pedir um check-in, envie as informações e arquivos permitidos. Uploads têm limite de quantidade, tamanho e tipo; anexos privados são servidos por URL assinada.

## 11. Buscas e notificações

Em **Minhas buscas**, filtros podem ser salvos para uso posterior. Alertas ativos podem gerar notificações quando houver correspondência, conforme o processamento configurado no backend.

Em **Notificações**, é possível ler avisos e marcar itens como lidos. A tela de preferências controla canais e tipos disponíveis.

## 12. Denúncias

Usuários autenticados podem criar uma denúncia em `/denuncias/nova` e acompanhar as próprias denúncias em `/minhas-denuncias`.

A denúncia informa alvo, categoria, descrição e anexos permitidos. Para maus-tratos e abandono, o sistema também orienta procurar canais oficiais, pois a plataforma não substitui uma denúncia formal.

O denunciado não recebe a identidade do denunciante. Somente moderadores podem listar e resolver denúncias pela área administrativa da API.

## 13. Área de responsáveis e organizações

O menu da organização pode incluir:

- painel;
- pets;
- solicitações recebidas;
- adoções;
- prontuários;
- membros;
- convites;
- dados da organização.

Se a pessoa participar de mais de uma organização, deve selecionar o contexto correto. Dados e permissões são isolados por organização.

### Pets

Membros autorizados podem cadastrar, editar e arquivar pets da organização. Os campos derivados de saúde são atualizados pelo prontuário.

### Solicitações recebidas

A organização filtra solicitações por etapa e pet, consulta o perfil e o questionário, conversa com o candidato, propõe horários, registra entrevista, recusa com motivo ou aprova a adoção quando as regras permitirem.

### Prontuário

Membros da organização dona do pet podem registrar:

- vacinas;
- castração;
- condições de saúde;
- exames e anexos.

Cada alteração guarda autoria e data. Um membro de outra organização não pode editar o prontuário.

### Membros e convites

Administradores convidam pessoas por e-mail e papel. O link de convite expira e só pode ser aceito pela conta convidada. A organização deve conservar pelo menos um administrador.

## 14. Privacidade e segurança

- não compartilhe senha, access token ou link privado de convite;
- confira a organização selecionada antes de alterar dados;
- não publique documentos sensíveis em campos de texto ou anexos sem necessidade;
- use os canais oficiais em situações de maus-tratos, abandono ou risco imediato;
- encerre a sessão em computadores compartilhados.

## 15. Dúvidas frequentes

**Preciso criar uma conta?** Sim, para favoritar, solicitar, acompanhar processos ou administrar pets. A navegação pública pode mostrar início, listagem e detalhes.

**Posso favoritar sem completar todo o perfil?** Sim. O perfil completo é exigido quando o fluxo de compatibilidade ou solicitação precisar desses dados.

**Por que uma opção não aparece?** Ela pode depender do tipo de conta, da organização selecionada, do papel do membro ou do estado atual da solicitação.

**Por que algumas imagens não aparecem?** A URL externa pode estar indisponível ou o storage pode não estar configurado.

**Recebi 401 ou fui para o login.** A sessão não foi restaurada ou expirou. Entre novamente.

**Recebi 403.** A conta está autenticada, mas não possui vínculo ou permissão para a ação.

**Algo deu errado.** Use **Tentar novamente**. Se persistir, envie ao responsável pelo sistema a rota, o horário e o identificador da requisição exibido nos logs, sem compartilhar senha ou token.
