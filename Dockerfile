# Imagem única do monorepo: serve para a API, o frontend e o mock-server.
# O compose (docker-compose.yml) escolhe qual processo cada container executa.
FROM node:22-bookworm-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends ca-certificates openssl \
  && rm -rf /var/lib/apt/lists/*

# Copia primeiro o que o `npm ci` precisa (o postinstall gera o client Prisma).
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/shared/package.json packages/shared/package.json
COPY apps/api/prisma.config.ts apps/api/prisma.config.ts
COPY apps/api/prisma ./apps/api/prisma

RUN npm ci

COPY . .

# O shared é importado por web e api; construí-lo aqui evita retrabalho na subida.
RUN npm run build:shared

HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3002/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["sh", "/app/docker/start.sh"]
