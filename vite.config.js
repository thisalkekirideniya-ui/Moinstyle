import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// In development the backend (Moinstyle-backend, port 4000) supplies the content,
// takes booking requests and serves uploaded photos.
const api = { target: 'http://localhost:4000', changeOrigin: true }

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': api,
      '/images/u': api,
    },
  },
})
