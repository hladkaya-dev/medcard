import { serve } from '@hono/node-server'
import { createApp } from './app.ts'
import { connectDatabase } from './database.ts'

const { DATABASE_URL, PORT = '3000' } = process.env
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set, see server/.env.example')

const database = connectDatabase(DATABASE_URL)
const app = createApp({ pingDatabase: database.ping })

// Only this computer can reach the server until it has sign-in.
serve({ fetch: app.fetch, port: Number(PORT), hostname: '127.0.0.1' }, ({ port }) => {
  console.log(`Server: http://localhost:${port}/api/health`)
})
