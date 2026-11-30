-- A migration da fila de jobs (20261122120000_jobs) usa sha224(), que vem do
-- pgcrypto. No Neon a extensão já existe; no Postgres local precisamos criá-la.
CREATE EXTENSION IF NOT EXISTS pgcrypto;
