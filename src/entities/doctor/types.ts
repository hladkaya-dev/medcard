/** The same fields as in the server's response, see docs/server.md. Dates are 'YYYY-MM-DD'. */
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

/** The port: what the app needs from a storage of doctors, whatever stands behind it. */
export type DoctorStorage = {
  getAll: () => Promise<Doctor[]>
}
