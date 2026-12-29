import type { Doctor } from '../types'

/** Dates are 'YYYY-MM-DD' strings, so comparing them as text compares them in time. */
function toDateString(year: number, monthIndex: number, day: number) {
  return new Date(Date.UTC(year, monthIndex, day)).toISOString().slice(0, 10)
}

function getToday() {
  const now = new Date()
  return toDateString(now.getFullYear(), now.getMonth(), now.getDate())
}

/** 31 August plus 6 months is 28 February, not 3 March. */
function addMonths(date: string, months: number) {
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number)
  const lastDay = new Date(Date.UTC(year, month + months, 0)).getUTCDate()
  return toDateString(year, month - 1 + months, Math.min(day, lastDay))
}

/** The booked day, or the last visit plus the period. null if there is nothing to count from. */
export function getNextVisit({ bookedVisit, lastVisit, visitEveryMonths }: Doctor) {
  if (bookedVisit) return bookedVisit
  return lastVisit && visitEveryMonths ? addMonths(lastVisit, visitEveryMonths) : null
}

/** A month before the visit, or later, while no day is booked. */
export function isTimeToBook(doctor: Doctor) {
  const nextVisit = getNextVisit(doctor)
  return !doctor.bookedVisit && nextVisit !== null && nextVisit <= addMonths(getToday(), 1)
}

/** Regular doctors, the nearest visit first; those without a date come last. */
export function getRegularDoctors(doctors: Doctor[]) {
  const key = (doctor: Doctor) => getNextVisit(doctor) ?? '9999'
  return doctors
    .filter((doctor) => doctor.visitEveryMonths !== null)
    .sort((a, b) => key(a).localeCompare(key(b)))
}

/** One-off doctors, the latest visit first; those without a date come last. */
export function getOneOffDoctors(doctors: Doctor[]) {
  const key = (doctor: Doctor) => doctor.lastVisit ?? ''
  return doctors
    .filter((doctor) => doctor.visitEveryMonths === null)
    .sort((a, b) => key(b).localeCompare(key(a)))
}
