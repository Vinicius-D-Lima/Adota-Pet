# Manual de instalação

Como preparar o AdotaPet em uma máquina nova e executar a aplicação completa ou o modo de demonstração.

## 1. Pré-requisitos

| Item       | Requisito                         | Como conferir     |
| ---------- | --------------------------------- | ----------------- |
| Node.js    | 22.12 ou superior                 | `node --version`  |
| npm        | 10 ou superior                    | `npm --version`   |
| Git        | versão recente                    | `git --version`   |
| PostgreSQL | instância acessível para API real | string de conexão |
| Navegador  | Chrome, Edge ou Firefox atual     | página “Sobre”    |

O PostgreSQL pode ser local ou hospedado. O fluxo padrão usa banco na nuvem e não depende de Docker, mas há um compose opcional (seção 2) que sobe tudo com um Postgres local. Para executar somente o mock, PostgreSQL, storage e SMTP não são necessários.

## 2. Testar com Docker (caminho mais simples)

Para uma demonstração sem configurar `.env`, banco na nuvem ou Node na máquina, use o compose da raiz. Ele sobe o Postgres, aplica as migrations, semeia os dados iniciais e inicia a API e o frontend:

```bash
docker compose up --build
```

- frontend: <http://localhost:5173>;
- API: <http://localhost:3002>;
- saúde: <http://localhost:3002/health>;
- documentação OpenAPI: <http://localhost:3002/docs>.

Contas de demonstração: `demo@adotapet.local`, `contato@institutopatinhas.org`, `demo-empty@adotapet.local` e `moderador@adotapet.local` (senha `Senha@123`).

O seed é executado apenas quando o banco está vazio; os dados criados durante o teste sobrevivem a `docker compose down`. Para descartar tudo e recomeçar:

```bash
docker compose down -v
docker compose up --build
```

Modo opcional sem banco, usando o mock-server em vez da API real:

```bash
docker compose --profile mock up mock web-mock --build
```

Nesse modo o frontend fica em <http://localhost:5174> e o mock em <http://localhost:3001>; o perfil demo pode ser trocado com `MOCK_DEMO_USER_ID` e `MOCK_DEMO_ROLE`.

Variáveis de ambiente do compose, opcionais: `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `JWT_SECRET`, `CORS_ORIGIN`, `WEB_PORT`, `API_PORT`, `JOBS_ENABLED`, `MOCK_DEMO_USER_ID` e `MOCK_DEMO_ROLE`. Defina-as em um `.env` na raiz (não versionado) ou prefixando o comando. O `JWT_SECRET` padrão serve apenas para demonstração.

As seções abaixo descrevem a instalação tradicional, sem Docker.

## 3. Obter o código

```bash
git clone https://github.com/Vinicius-D-Lima/Adota-Pet.git
cd Adota-Pet
git switch dev
```

Use uma branch própria para alterações. A `dev` é a branch de integração e a `main` recebe versões validadas.

## 4. Instalar as dependências

```bash
npm ci
```

`npm ci` usa exatamente o `package-lock.json` e instala os workspaces `apps/web`, `apps/api` e `packages/shared`. Use `npm install` somente quando realmente precisar alterar dependências ou atualizar o lockfile.

Se o comando chamar o npm do Windows dentro do WSL, ative primeiro o Node instalado no Linux:

```bash
source ~/.nvm/nvm.sh
nvm use 22
```

## 5. Configurar o frontend

O frontend usa `/api` por padrão e o Vite encaminha as chamadas para a API configurada.

```bash
cp apps/web/.env.example apps/web/.env
```

| Variável                | Padrão           | Descrição                        |
| ----------------------- | ---------------- | -------------------------------- |
| `VITE_API_URL`          | `/api`           | URL base usada pelo cliente HTTP |
| `VITE_API_PROXY_TARGET` | `localhost:3002` | Destino do proxy no modo real    |
| `MOCK_PORT`             | `3001`           | Porta da API simulada            |
| `MOCK_DELAY_MS`         | `300`            | Latência artificial do mock      |

## 6. Configurar a API real

```bash
cp apps/api/.env.example apps/api/.env
```

Preencha pelo menos:

```dotenv
DATABASE_URL="postgresql://usuario:senha@host:5432/adotapet?sslmode=verify-full"
JWT_SECRET="uma-chave-aleatoria-com-pelo-menos-32-caracteres"
CORS_ORIGIN=http://localhost:5173
```

Nunca versione `apps/api/.env`. Use o `.env.example` somente como modelo e mantenha credenciais diferentes para desenvolvimento, teste e produção.

### Variáveis principais

| Grupo        | Variáveis                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------- |
| Servidor     | `NODE_ENV`, `PORT`, `CORS_ORIGIN`, `BODY_LIMIT`, `LOG_LEVEL`                                |
| Banco        | `DATABASE_URL`, `TEST_DATABASE_URL`                                                         |
| Autenticação | `JWT_SECRET`, `JWT_ACCESS_TTL`, `JWT_REFRESH_TTL_DAYS`, `REFRESH_COOKIE_NAME`               |
| Cookie       | `COOKIE_SECURE`, `COOKIE_SAME_SITE`                                                         |
| Rate limit   | `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_MS`, `LOGIN_RATE_LIMIT_MAX`, `CHAT_RATE_LIMIT_MAX`     |
| Jobs         | `JOBS_ENABLED`, `PG_BOSS_SCHEMA`, `JOBS_SHUTDOWN_TIMEOUT_MS`                                |
| Arquivos     | `STORAGE_ENDPOINT`, `STORAGE_REGION`, `STORAGE_BUCKET`, credenciais e tempo da URL assinada |
| E-mail       | `SMTP_HOST`, `SMTP_PORT`, `SMTP_FROM`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`          |

Consulte os comentários de `apps/api/.env.example` para valores, comportamento opcional e recomendações.

### Cookie em desenvolvimento

Em HTTP local, `COOKIE_SECURE=true` impede o navegador de enviar o cookie. Para desenvolvimento exclusivamente local, use:

```dotenv
COOKIE_SECURE=false
COOKIE_SAME_SITE=lax
```

Volte a usar cookie seguro em ambientes HTTPS.

## 7. Preparar o banco e executar a aplicação completa

```bash
npm run db:generate
npm run db:deploy
npm run db:seed
npm run dev:all
```

Endereços:

- frontend: <http://localhost:5173>;
- API: <http://localhost:3002>;
- saúde: <http://localhost:3002/health>;
- documentação OpenAPI: <http://localhost:3002/docs>.

Durante o desenvolvimento de uma migration nova, use `npm run db:migrate`. Para aplicar migrations existentes, use `npm run db:deploy`. `db:push` não substitui a validação do histórico de migrations.

## 8. Executar o modo de demonstração

```bash
npm run dev:mock
```

Endereços:

- frontend: <http://localhost:5173>;
- API simulada: <http://localhost:3001>.

Na primeira execução, o mock cria `apps/web/mock-server/db.json` a partir do seed. Para restaurar os dados:

```bash
npm run mock:reset
```

O modo mock usa contas de demonstração e não reproduz a autenticação, autorização, transações, jobs, e-mail ou armazenamento da API real.

## 9. Conferir a instalação

### Aplicação real

1. `GET http://localhost:3002/health` deve responder 200 e informar que o banco está disponível.
2. `http://localhost:3002/docs` deve abrir a interface OpenAPI.
3. `http://localhost:5173` deve carregar a página inicial e permitir cadastro ou login.

### Qualidade

```bash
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

Todos esses comandos devem terminar sem erro antes de uma entrega. Se a suíte falhar, registre e corrija as falhas; não considere apenas o build como validação completa.

## 10. Build e execução da versão compilada

```bash
npm run build
npm run start -w @adotapet/api
npm run preview
```

As saídas ficam em:

- `packages/shared/dist`;
- `apps/web/dist`;
- `apps/api/dist`.

O preview do frontend continua precisando de uma API acessível.

## 11. Publicação

Uma publicação real precisa de:

1. PostgreSQL separado por ambiente;
2. API Express executada como processo Node;
3. frontend estático com `VITE_API_URL` ou proxy apontando para a API;
4. HTTPS, CORS e cookies configurados para os domínios reais;
5. storage compatível com S3 quando uploads forem utilizados;
6. SMTP quando o envio de e-mail for habilitado;
7. execução de `npm run db:deploy` antes da nova versão da API.

O GitHub Actions atual valida o código, mas não realiza deploy.

## 12. Problemas comuns

| Sintoma                                           | Causa provável                                 | Solução                                                       |
| ------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------- |
| `vite` ou `prisma: not found`                     | dependências ausentes                          | execute `npm ci`                                              |
| npm abre `C:\Windows\package.json` dentro do WSL  | npm do Windows foi selecionado                 | ative o nvm do WSL e use Node 22                              |
| API informa que `JWT_SECRET` é obrigatório        | `.env` ausente ou incompleto                   | copie `.env.example` e configure uma chave com 32+ caracteres |
| API informa que `DATABASE_URL` é obrigatória      | banco não configurado                          | configure a URL do PostgreSQL                                 |
| Proxy retorna `ECONNREFUSED 127.0.0.1:3002`       | API real não iniciou                           | confira o erro no terminal da API                             |
| Login funciona, mas a sessão não restaura em HTTP | cookie marcado como `Secure`                   | use `COOKIE_SECURE=false` somente no ambiente local           |
| `/health` responde 503                            | banco indisponível                             | valide URL, rede, SSL e migrations                            |
| Imagens não aparecem                              | URL externa indisponível ou storage sem config | verifique rede e variáveis `STORAGE_*`                        |
| `npm test` pula testes do banco                   | `TEST_DATABASE_URL` ausente                    | configure um banco exclusivo de testes                        |
| `format:check` acusa pastas locais de ferramentas | arquivos não rastreados entram na varredura    | ajuste o `.gitignore` sem versionar artefatos locais          |
| `EADDRINUSE`                                      | porta ocupada                                  | encerre a outra instância ou altere a porta                   |
| `docker: command not found` dentro do WSL         | integração WSL do Docker Desktop desligada     | ative a integração no Docker Desktop e reabra o terminal      |
| Compose falha em `sha224()` durante as migrations | volume antigo sem a extensão `pgcrypto`        | `docker compose down -v` e suba novamente                     |
| Porta 5173/3002 conflita com outro processo       | porta já reservada na máquina                  | defina `WEB_PORT`/`API_PORT` no `.env` da raiz                 |
