import { getJson } from '@/shared/api/get-json'
import { API_URL } from '@/shared/config/api'
import type { Doctor, DoctorStorage } from '../types'

/** The adapter: keeps doctors on our server. */
export const serverDoctorStorage: DoctorStorage = {
  // Without a server there are no doctors yet, which is not an error.
  getAll: async () => (API_URL ? getJson<Doctor[]>('/doctors') : []),
}
