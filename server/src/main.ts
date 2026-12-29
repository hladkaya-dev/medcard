import { createApp } from './app.ts'
import { connectDatabase } from './database.ts'

const { DATABASE_URL, PORT = '3000', HOST = '127.0.0.1' } = process.env
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set, see server/.env.example')

const app = createApp(connectDatabase(DATABASE_URL), { logger: true })

// By default only this computer can reach the server. On Render, HOST opens it to the internet.
await app.listen({ port: Number(PORT), host: HOST })
