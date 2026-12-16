import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi } from '../api/admin'
import { setUnauthorizedHandler } from '../api/client'
import type { AdminUser } from '../types'
import { AuthContext, type AuthStatus } from './authContext'

// Who is signed in. The session itself is an httpOnly JWT cookie set by the
// backend; here we only keep the admin's name/email for the UI.

export function AuthProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState<AdminUser | null>(null)
  const [status, setStatus] = useState<AuthStatus>('checking')

  // On load, ask the backend whether the cookie is still a valid session.
  useEffect(() => {
    authApi
      .me()
      .then(({ admin }) => {
        setAdmin(admin)
        setStatus('signed-in')
      })
      .catch(() => setStatus('signed-out'))
  }, [])

  // Any API call that comes back 401 (e.g. the token expired) signs the admin out.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      setAdmin(null)
      setStatus('signed-out')
    })
    return () => setUnauthorizedHandler(null)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const { admin } = await authApi.login(email, password)
    setAdmin(admin)
    setStatus('signed-in')
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } finally {
      setAdmin(null)
      setStatus('signed-out')
    }
  }, [])

  const value = useMemo(() => ({ status, admin, login, logout }), [status, admin, login, logout])
  return <AuthContext value={value}>{children}</AuthContext>
}
