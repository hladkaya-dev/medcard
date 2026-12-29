import Fastify from 'fastify'
import type { Database } from './database.ts'
import { doctorsRoutes } from './modules/doctors/doctors.routes.ts'
import { healthRoutes } from './modules/health/health.routes.ts'

export function createApp(database: Database, { logger = false } = {}) {
  const app = Fastify({ logger })

  app.register(healthRoutes(database), { prefix: '/api' })
  app.register(doctorsRoutes(database), { prefix: '/api' })

  return app
}
