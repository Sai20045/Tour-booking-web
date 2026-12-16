import type { CookieOptions } from 'express'
import jwt, { type SignOptions } from 'jsonwebtoken'
import { env, isProduction } from '../config/env.ts'

// Admin sessions are a signed JWT kept in an httpOnly cookie, so page
// JavaScript (and anything injected into it) can never read the token.

export const AUTH_COOKIE = 'yourtrip_admin'

export interface AdminTokenPayload {
  sub: string // admin id
  email: string
}

export function signAdminToken(payload: AdminTokenPayload): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
    algorithm: 'HS256',
  })
}

// Returns the payload, or null if the token is missing, forged or expired.
export function verifyAdminToken(token: string | undefined): AdminTokenPayload | null {
  if (!token) return null
  try {
    const decoded = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] })
    if (typeof decoded === 'string' || typeof decoded.sub !== 'string') return null
    return { sub: decoded.sub, email: String(decoded.email) }
  } catch {
    return null
  }
}

export function authCookieOptions(): CookieOptions {
  return {
    httpOnly: true,
    secure: isProduction, // HTTPS-only in production
    // Strict: the browser never sends the cookie on requests started by other sites (CSRF protection).
    sameSite: 'strict',
    path: '/api',
  }
}
