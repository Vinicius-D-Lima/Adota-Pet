// Prepara o banco local usado pelo compose: espera o Postgres, aplica as
// migrations versionadas e semeia os dados demo apenas quando o banco está vazio.
// Assim um `docker compose up` repetido não apaga o que o professor cadastrou.
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
// `pg` é dependência transitiva de @prisma/adapter-pg; resolver a partir do
// workspace da API evita depender do hoisting do npm na raiz.
const requireFromApi = createRequire(path.join(root, 'apps/api/package.json'))
const { Client } = requireFromApi('pg')

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  console.error('DATABASE_URL não definida (configure o compose).')
  process.exit(1)
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function run(label, args) {
  console.log(`\n▶ ${label}`)
  execFileSync('npm', args, {
    cwd: root,
    env: process.env,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
}

async function waitForPostgres() {
  for (let attempt = 1; attempt <= 60; attempt++) {
    const client = new Client({ connectionString, connectionTimeoutMillis: 2000 })
    try {
      await client.connect()
      await client.query('SELECT 1')
      await client.end()
      console.log('✔ Postgres pronto')
      return
    } catch (error) {
      await client.end().catch(() => {})
      if (attempt === 60) throw error
      if (attempt === 1 || attempt % 10 === 0) {
        console.log(`⏳ Aguardando o Postgres (${attempt}/60)...`)
      }
      await sleep(1000)
    }
  }
}

async function userCount() {
  const client = new Client({ connectionString })
  await client.connect()
  try {
    const { rows } = await client.query('SELECT COUNT(*)::int AS total FROM "User"')
    return rows[0].total
  } finally {
    await client.end()
  }
}

try {
  await waitForPostgres()
  run('Aplicando migrations', ['run', 'db:deploy'])

  const total = await userCount()
  if (total === 0) {
    run('Semeando contas e pets de demonstração', ['run', 'db:seed'])
  } else {
    console.log(`✔ Banco já tem ${total} usuário(s); mantendo os dados existentes.`)
  }
  console.log('\n✔ Banco pronto para uso.')
} catch (error) {
  console.error('\n✖ Falha ao preparar o banco:', error)
  process.exit(1)
}
