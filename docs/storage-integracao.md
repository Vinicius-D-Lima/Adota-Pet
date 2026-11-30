# Integração do módulo de armazenamento (#94)

> **Estado atual:** o módulo compatível com S3 está integrado a fotos de pets, check-ins, anexos de denúncias e exames do prontuário. O bucket permanece privado e a leitura ocorre por URL assinada pela API.

## Arquitetura

| Peça                            | Onde                                                       |
| ------------------------------- | ---------------------------------------------------------- |
| Interface e implementação S3    | `apps/api/src/storage.ts`                                  |
| Escopos por recurso             | `STORAGE_SCOPES` em `apps/api/src/storage.ts`              |
| Validação de conteúdo e limite  | `validateUploadFiles()`                                    |
| Chaves geradas no servidor      | `buildObjectKey()`                                         |
| Assinatura e verificação de URL | `signObjectUrl()` / `verifyObjectToken()`                  |
| Rotas genéricas                 | `apps/api/src/routes/storage.ts`                           |
| Upload de fotos de pet          | `apps/api/src/routes/pets.ts`                              |
| Upload de check-in              | `apps/api/src/routes/checkIns.ts`                          |
| Anexos de denúncia              | `apps/api/src/routes/reports.ts`                           |
| Anexo de exame                  | `apps/api/src/routes/medicalRecords.ts` e rotas de storage |
| Metadados e vínculo             | modelo `StorageObject`                                     |
| Contrato compartilhado          | `packages/shared/src/storageSchema.ts`                     |
| Testes do módulo                | `apps/api/src/storage.test.ts`                             |

## Regra de ouro

Nenhum módulo deve tornar o bucket público nem falar com o provedor de maneira paralela ao serviço comum. O servidor valida o conteúdo, gera a chave, registra `resourceType`/`resourceId` e controla a autorização da URL.

O nome, a extensão e o `Content-Type` enviados pelo navegador não são fonte de verdade. O tipo é detectado pelo conteúdo e a resposta usa `X-Content-Type-Options: nosniff`.

## Escopos atuais

| Escopo             | Recurso        | Uso                                     |
| ------------------ | -------------- | --------------------------------------- |
| `petPhoto`         | `PET`          | fotos do animal                         |
| `checkInPhoto`     | `CHECKIN`      | evidências do acompanhamento pós-adoção |
| `reportAttachment` | `REPORT`       | anexos da denúncia                      |
| `medicalExam`      | `MEDICAL_EXAM` | imagens e PDFs de exames                |

Os limites de MIME, quantidade e tamanho ficam em `STORAGE_SCOPES`. Alterá-los em uma rota sem alterar a fonte comum cria divergência e deve ser evitado.

## Autorização por recurso

### Pet

Somente membro autorizado da organização dona do pet envia ou remove suas fotos. A exclusão do pet chama a limpeza dos objetos vinculados.

### Check-in

O upload é vinculado ao check-in e à adoção. A API precisa confirmar que o usuário pode atuar naquela adoção antes de armazenar ou entregar o arquivo.

### Denúncia

O denunciante envia anexos na criação. A leitura é restrita às identidades autorizadas, sem expor o denunciante ao alvo. Moderação deve usar uma política explícita, não uma URL pública.

### Exame médico

Somente membro da organização dona do pet administra o exame. A visão pública do prontuário não devolve anexos nem observações privadas. A URL do objeto é concedida apenas após a verificação do vínculo.

## Ciclo de vida

1. A regra de negócio cria ou identifica o registro dono.
2. O arquivo é validado conforme o escopo.
3. A chave é gerada no servidor.
4. O objeto é enviado ao provedor.
5. `StorageObject` registra proprietário, recurso e metadados.
6. A leitura autorizada gera uma URL de curta duração.
7. Ao excluir o registro dono, seus objetos são removidos.

Quando banco e storage não puderem participar da mesma transação, o fluxo precisa tratar compensação e objetos órfãos explicitamente.

## Checklist para alterações

- [ ] Usa um `STORAGE_SCOPES` existente ou altera a definição central.
- [ ] Valida assinatura real do arquivo, quantidade e tamanho.
- [ ] Gera a chave no servidor.
- [ ] Registra `resourceType` e `resourceId` corretos.
- [ ] Confere autorização sobre o recurso antes do upload e da URL.
- [ ] Não devolve chave interna como se fosse URL pública.
- [ ] Entrega somente por URL assinada de curta duração.
- [ ] Remove objetos quando o recurso dono é excluído.
- [ ] Possui teste funcional e tentativa de BOLA/IDOR.
- [ ] Possui teste de MIME falso, excesso de tamanho e nome malicioso quando aplicável.

## Provedor e ambiente

O código depende da API S3, não de um fornecedor específico. Configure:

- `STORAGE_ENDPOINT`;
- `STORAGE_REGION`;
- `STORAGE_BUCKET`;
- `STORAGE_ACCESS_KEY_ID`;
- `STORAGE_SECRET_ACCESS_KEY`;
- `STORAGE_FORCE_PATH_STYLE`;
- `STORAGE_SIGNED_URL_TTL_SECONDS`.

Com endpoint vazio, o SDK usa o comportamento padrão da AWS. SeaweedFS, R2 e outros provedores compatíveis são selecionados apenas por configuração.

Os testes usam `s3rver` em processo. Vulnerabilidades desse pacote afetam a ferramenta de desenvolvimento/teste, não o bundle de produção, mas ainda devem ser acompanhadas e atualizadas com cuidado.
