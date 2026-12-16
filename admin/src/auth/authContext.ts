import { createContext } from 'react'
import type { AdminUser } from '../types'

export type AuthStatus = 'checking' | 'signed-in' | 'signed-out'

export interface AuthContextValue {
  status: AuthStatus
  admin: AdminUser | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
