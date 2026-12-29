import { API_URL } from '@/shared/config/api'

/** Reads JSON from the server. A failed response becomes an error, because fetch does not throw on it. */
export async function getJson<Data>(path: string): Promise<Data> {
  const response = await fetch(`${API_URL}${path}`)
  if (!response.ok) throw new Error(`GET ${path} failed with status ${response.status}`)
  return response.json()
}
