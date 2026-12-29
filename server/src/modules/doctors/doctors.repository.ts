import type { Database } from '../../database.ts'

export type Doctor = {
  id: string
  name: string
  specialty: string
  phone: string | null
  /** null for a one-off doctor. */
  visitEveryMonths: number | null
  lastVisit: string | null
  bookedVisit: string | null
}

export function listDoctors(database: Database) {
  // Columns are named one by one so that a column added later does not reach the app by accident.
  return database.query<Doctor>(`
    select
      id,
      name,
      specialty,
      phone,
      visit_every_months as "visitEveryMonths",
      last_visit as "lastVisit",
      booked_visit as "bookedVisit"
    from doctors
    order by name
  `)
}
