import { Pool } from 'pg'

export function connectDatabase(connectionString: string) {
  // A pool keeps a few open connections and reuses them between requests.
  const pool = new Pool({ connectionString, connectionTimeoutMillis: 10_000 })

  // Neon closes idle connections when it goes to sleep. Without this handler that would stop the server.
  pool.on('error', (error) => console.error('Idle database connection closed:', error.message))

  return {
    ping: async () => {
      await pool.query('select 1')
    },
  }
}
