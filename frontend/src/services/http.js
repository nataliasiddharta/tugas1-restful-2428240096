import axios from 'axios'

export const TOKEN_KEY = 'token'
export const USER_KEY = 'user'

// Satu instance axios untuk seluruh aplikasi.
const http = axios.create({ baseURL: import.meta.env.VITE_API_URL })

// Request interceptor: otomatis menyertakan token JWT di setiap permintaan.
http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Response interceptor: jika token ditolak server (kedaluwarsa/tidak valid), bersihkan sesi.
http.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      window.dispatchEvent(new Event('auth:expired'))
    }
    return Promise.reject(err)
  },
)

export default http
