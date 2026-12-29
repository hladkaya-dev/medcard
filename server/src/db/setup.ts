import { readdir, readFile } from 'node:fs/promises'
import { Client } from 'pg'

const MIGRATIONS_DIR = new URL('./migrations/', import.meta.url)
const SEED_FILE = new URL('./seed.sql', import.meta.url)

/** Runs the migrations that this database has not seen yet, in the order of their numbers. */
async function applyMigrations(client: Client) {
  await client.query('create table if not exists applied_migrations (name text primary key)')
  const { rows } = await client.query<{ name: string }>('select name from applied_migrations')
  const applied = new Set(rows.map((row) => row.name))

  for (const name of (await readdir(MIGRATIONS_DIR)).sort()) {
    if (applied.has(name)) continue
    const sql = await readFile(new URL(name, MIGRATIONS_DIR), 'utf8')
    // All or nothing: closing the connection after an error cancels an unfinished transaction.
    await client.query('begin')
    await client.query(sql)
    await client.query('insert into applied_migrations (name) values ($1)', [name])
    await client.query('commit')
    console.log(`Applied ${name}`)
  }
}

async function addMadeUpDoctors(client: Client) {
  const { rows } = await client.query('select 1 from doctors limit 1')
  if (rows.length > 0) return
  await client.query(await readFile(SEED_FILE, 'utf8'))
  console.log('Added made-up doctors')
}

const { DATABASE_URL } = process.env
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set, see server/.env.example')

const client = new Client({ connectionString: DATABASE_URL, connectionTimeoutMillis: 10_000 })
await client.connect()
try {
  await applyMigrations(client)
  if (process.argv.includes('--made-up-doctors')) await addMadeUpDoctors(client)
} finally {
  await client.end()
}
