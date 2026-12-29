import { useQuery } from '@tanstack/react-query'
import type { DoctorStorage } from '../types'
import { serverDoctorStorage } from './server-doctor-storage'

// The only place that chooses the adapter.
const storage: DoctorStorage = serverDoctorStorage

export function useDoctors() {
  return useQuery({ queryKey: ['doctors'], queryFn: storage.getAll })
}
