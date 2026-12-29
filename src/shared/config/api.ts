/** Address of the server's API: the Vite proxy in development, Render on the published site. */
export const API_URL = import.meta.env.VITE_API_URL

/** How long to keep trying to reach the server. The free server on Render falls asleep and needs about a minute to wake up. */
export const SERVER_WAIT_MS = import.meta.env.PROD ? 90_000 : 1_000
