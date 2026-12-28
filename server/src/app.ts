import Fastify from 'fastify'
import type { Database } from './database.ts'
import { healthRoutes } from './routes/health.ts'

export function createApp(database: Database, { logger = false } = {}) {
  const app = Fastify({ logger })

  app.register(healthRoutes(database), { prefix: '/api' })

  return app
}
