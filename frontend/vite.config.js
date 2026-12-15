import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Membaca file .env (hanya variabel berawalan VITE_ yang terekspos ke browser)
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    server: {
      port: Number(env.VITE_PORT) || 5173, // harus sama dengan CORS_ORIGIN di backend
      strictPort: true,
    },
  }
})
