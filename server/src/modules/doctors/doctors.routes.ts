import type { FastifyPluginAsync } from 'fastify'
import type { Database } from '../../database.ts'
import { listDoctors } from './doctors.repository.ts'

export function doctorsRoutes(database: Database): FastifyPluginAsync {
  return async (app) => {
    app.get('/doctors', async (request, reply) => {
      try {
        return await listDoctors(database)
      } catch (error) {
        // By default Fastify would send the database error itself to the browser.
        request.log.error(error, 'Could not read doctors')
        return reply.code(503).send({ error: 'Doctors are unavailable' })
      }
    })
  }
}
