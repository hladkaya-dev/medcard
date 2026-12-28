import { Pool, type QueryResultRow } from 'pg'

/** The only thing routes know about the database. Tests pass in a fake with the same shape. */
export type Database = {
  /** Pass user input in `values` and refer to it as $1, $2 in `sql`; never build it into the string. */
  query: <Row extends QueryResultRow>(sql: string, values?: unknown[]) => Promise<Row[]>
}

export function connectDatabase(connectionString: string): Database {
  // A pool keeps a few open connections and reuses them between requests.
  const pool = new Pool({ connectionString, connectionTimeoutMillis: 10_000 })

  // Neon closes idle connections when it goes to sleep. Without this handler that would stop the server.
  pool.on('error', (error) => console.error('Idle database connection closed:', error.message))

  return {
    query: async <Row extends QueryResultRow>(sql: string, values?: unknown[]) => {
      const result = await pool.query<Row>(sql, values)
      return result.rows
    },
  }
}
