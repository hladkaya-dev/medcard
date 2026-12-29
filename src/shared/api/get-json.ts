import { API_URL, SERVER_WAIT_MS } from '@/shared/config/api'

const RETRY_DELAY_MS = 2_000
const REQUEST_TIMEOUT_MS = 30_000

/** Reads JSON from the server. A failed response becomes an error, because fetch does not throw on it. */
export async function getJson<Data>(path: string): Promise<Data> {
  const response = await fetchWhenAwake(`${API_URL}${path}`)
  if (!response.ok) throw new Error(`GET ${path} failed with status ${response.status}`)
  return response.json()
}

/** While the server wakes up, requests can fail or hang, so keep trying until the time is out. */
async function fetchWhenAwake(url: string) {
  const deadline = Date.now() + SERVER_WAIT_MS

  while (true) {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
      if (response.status < 500 || Date.now() > deadline) return response
    } catch (error) {
      if (Date.now() > deadline || !navigator.onLine) throw error
    }
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
  }
}
