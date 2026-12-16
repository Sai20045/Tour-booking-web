// Small fetch wrapper for the admin API.
// credentials: 'include' sends the httpOnly session cookie the backend set at
// sign-in. The admin app never sees or stores the JWT itself.

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api/v1'

export class ApiError extends Error {
  readonly status: number
  readonly fieldErrors: Record<string, string>

  constructor(status: number, message: string, fieldErrors: Record<string, string> = {}) {
    super(message)
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

// Called whenever the API says the session is missing or expired (set by AuthProvider).
let onUnauthorized: (() => void) | null = null
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler
}

export async function apiRequest<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? 'GET',
      credentials: 'include',
      headers: options.body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Is the backend running?')
  }

  if (response.status === 204) return undefined as T

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    if (response.status === 401 && !path.startsWith('/auth/')) onUnauthorized?.()
    const fieldErrors: Record<string, string> = {}
    if (Array.isArray(data?.details)) {
      for (const item of data.details) {
        if (typeof item?.field === 'string' && !fieldErrors[item.field]) fieldErrors[item.field] = String(item.message)
      }
    }
    throw new ApiError(response.status, data?.error ?? `Request failed (${response.status})`, fieldErrors)
  }
  return data as T
}

export const getErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'Something went wrong. Please try again.'
