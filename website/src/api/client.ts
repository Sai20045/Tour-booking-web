import axios from 'axios'

// One configured HTTP client for the whole website.
// Set VITE_API_BASE_URL in website/.env to point at another API.
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api/v1',
  timeout: 15000,
})

// Turns any API/network failure into a sentence we can show to visitors.
export function getApiErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return 'Cannot reach the server. Please check your connection and try again.'
    const message = (error.response.data as { error?: unknown } | undefined)?.error
    if (typeof message === 'string' && message) return message
  }
  return fallback
}

// Field-level messages from a 400 response, keyed by field name.
export function getApiFieldErrors(error: unknown): Record<string, string> {
  if (!axios.isAxiosError(error)) return {}
  const details = (error.response?.data as { details?: unknown } | undefined)?.details
  if (!Array.isArray(details)) return {}
  const fields: Record<string, string> = {}
  for (const item of details) {
    if (item && typeof item.field === 'string' && typeof item.message === 'string' && !fields[item.field]) {
      fields[item.field] = item.message
    }
  }
  return fields
}
