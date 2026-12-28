import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createApp } from './app.ts'

test('health reports a working database', async () => {
  const app = createApp({ pingDatabase: async () => {} })
  const response = await app.request('/api/health')
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { database: 'ok' })
})

test('health hides the reason when the database is unavailable', async (t) => {
  t.mock.method(console, 'error', () => {})
  const app = createApp({
    pingDatabase: async () => {
      throw new Error('password authentication failed')
    },
  })
  const response = await app.request('/api/health')
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), { database: 'unavailable' })
})
