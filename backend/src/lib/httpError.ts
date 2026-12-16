// An error with an HTTP status code. Throw it from any route handler and the
// error middleware turns it into a JSON response.
export class HttpError extends Error {
  readonly status: number
  readonly details?: unknown

  constructor(status: number, message: string, details?: unknown) {
    super(message)
    this.status = status
    this.details = details
  }
}

export const notFound = (what: string) => new HttpError(404, `${what} not found`)
