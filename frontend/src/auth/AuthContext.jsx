import { createContext, useContext, useEffect, useState } from 'react'
import { login as apiLogin } from '../services/api'
import { TOKEN_KEY, USER_KEY } from '../services/http'

const AuthContext = createContext(null)

function bacaUser() {
  try {
    return localStorage.getItem(TOKEN_KEY) ? JSON.parse(localStorage.getItem(USER_KEY)) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(bacaUser)

  // Interceptor memicu event ini saat token ditolak server.
  useEffect(() => {
    const habis = () => setUser(null)
    window.addEventListener('auth:expired', habis)
    return () => window.removeEventListener('auth:expired', habis)
  }, [])

  const login = async (email, password) => {
    const res = await apiLogin({ email, password })
    localStorage.setItem(TOKEN_KEY, res.token) // simpan token
    localStorage.setItem(USER_KEY, JSON.stringify(res.data))
    setUser(res.data)
    return res.data
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === 'admin', login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext)
