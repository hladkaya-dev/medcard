import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createApp } from '../../app.ts'
import type { Database } from '../../database.ts'
import type { Doctor } from './doctors.repository.ts'

const DOCTOR: Doctor = {
  id: '0b6f2f0e-8f5e-4c43-9d0e-2f3f0c1f7a11',
  name: 'dr Ewa Przykładowa',
  specialty: 'Gynaecologist',
  phone: '+48 000 000 002',
  visitEveryMonths: 12,
  lastVisit: '2026-02-11',
  bookedVisit: null,
}

function fakeDatabase(rows: unknown[]): Database {
  return { query: async <Row>() => rows as Row[] }
}

test('doctors returns the doctors from the database', async () => {
  const app = createApp(fakeDatabase([DOCTOR]))
  const response = await app.inject('/api/doctors')
  assert.equal(response.statusCode, 200)
  assert.deepEqual(response.json(), [DOCTOR])
})

test('doctors returns an empty list when there are none', async () => {
  const app = createApp(fakeDatabase([]))
  const response = await app.inject('/api/doctors')
  assert.equal(response.statusCode, 200)
  assert.deepEqual(response.json(), [])
})

test('doctors hides the reason when the database is unavailable', async () => {
  const app = createApp({
    query: async () => {
      throw new Error('password authentication failed')
    },
  })
  const response = await app.inject('/api/doctors')
  assert.equal(response.statusCode, 503)
  assert.deepEqual(response.json(), { error: 'Doctors are unavailable' })
})
