import { createApp } from './app.ts'
import { connectDatabase } from './database.ts'

const { DATABASE_URL, PORT = '3000' } = process.env
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set, see server/.env.example')

const app = createApp(connectDatabase(DATABASE_URL), { logger: true })

// Only this computer can reach the server until it has sign-in.
await app.listen({ port: Number(PORT), host: '127.0.0.1' })
