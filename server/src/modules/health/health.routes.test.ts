import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createApp } from '../../app.ts'

test('health reports a working database', async () => {
  const app = createApp({ query: async () => [] })
  const response = await app.inject('/api/health')
  assert.equal(response.statusCode, 200)
  assert.deepEqual(response.json(), { database: 'ok' })
})

test('only the published site may read responses in a browser', async () => {
  const app = createApp({ query: async () => [] })
  const response = await app.inject({
    url: '/api/health',
    headers: { origin: 'https://example.com' },
  })
  assert.equal(response.headers['access-control-allow-origin'], 'https://hladkaya-dev.github.io')
})

test('health hides the reason when the database is unavailable', async () => {
  const app = createApp({
    query: async () => {
      throw new Error('password authentication failed')
    },
  })
  const response = await app.inject('/api/health')
  assert.equal(response.statusCode, 503)
  assert.deepEqual(response.json(), { database: 'unavailable' })
})
