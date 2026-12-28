import { Hono } from 'hono'

/** What the routes need from the outside world. Tests pass in a fake instead of a real database. */
export type Dependencies = {
  pingDatabase: () => Promise<void>
}

export function createApp({ pingDatabase }: Dependencies) {
  const app = new Hono().basePath('/api')

  app.get('/health', async (c) => {
    try {
      await pingDatabase()
      return c.json({ database: 'ok' })
    } catch (error) {
      // The details stay in the server log: they may reveal how the database is set up.
      console.error('Database is unavailable:', error)
      return c.json({ database: 'unavailable' }, 503)
    }
  })

  return app
}
