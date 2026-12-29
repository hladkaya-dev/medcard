import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // The site is served from https://<user>.github.io/medcard/
  base: '/medcard/',
  // The browser sees one origin, so the server needs no CORS settings.
  server: { proxy: { '/api': 'http://127.0.0.1:3000' } },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
