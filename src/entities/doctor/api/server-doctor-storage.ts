import { getJson } from '@/shared/api/get-json'
import type { Doctor, DoctorStorage } from '../types'

/** The adapter: keeps doctors on our server. */
export const serverDoctorStorage: DoctorStorage = {
  getAll: () => getJson<Doctor[]>('/doctors'),
}
