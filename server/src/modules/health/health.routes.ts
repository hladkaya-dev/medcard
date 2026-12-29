import type { FastifyPluginAsync } from 'fastify'
import type { Database } from '../../database.ts'

/** Example route: shows whether the server can reach the database. */
export function healthRoutes(database: Database): FastifyPluginAsync {
  return async (app) => {
    app.get('/health', async (request, reply) => {
      try {
        await database.query('select 1')
        return { database: 'ok' }
      } catch (error) {
        // The details stay in the server log: they may reveal how the database is set up.
        request.log.error(error, 'Database is unavailable')
        return reply.code(503).send({ database: 'unavailable' })
      }
    })
  }
}
