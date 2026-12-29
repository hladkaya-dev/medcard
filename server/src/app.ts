import cors from '@fastify/cors'
import Fastify from 'fastify'
import type { Database } from './database.ts'
import { doctorsRoutes } from './modules/doctors/doctors.routes.ts'
import { healthRoutes } from './modules/health/health.routes.ts'

// Browsers let only pages from this address read the responses.
const SITE_ORIGIN = 'https://hladkaya-dev.github.io'

export function createApp(database: Database, { logger = false } = {}) {
  const app = Fastify({ logger })

  app.register(cors, { origin: SITE_ORIGIN })
  app.register(healthRoutes(database), { prefix: '/api' })
  app.register(doctorsRoutes(database), { prefix: '/api' })

  return app
}
