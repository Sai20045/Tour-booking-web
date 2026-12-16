import type { ErrorRequestHandler, RequestHandler } from 'express'
import { ZodError } from 'zod'
import { isProduction } from '../config/env.ts'
import { Prisma } from '../generated/prisma/client.ts'
import { HttpError } from '../lib/httpError.ts'

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ error: `No route for ${req.method} ${req.path}` })
}

// Turns any thrown error into a JSON response. Internal details (stack traces,
// SQL) are never sent to the browser; they are only logged on the server.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message, details: err.details })
    return
  }
  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Please check the highlighted fields.',
      details: err.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message })),
    })
    return
  }
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      res.status(409).json({ error: 'A record with that value already exists (for example the same slug).' })
      return
    }
    if (err.code === 'P2003') {
      res.status(409).json({ error: 'This record is still used elsewhere (for example a tour with bookings).' })
      return
    }
    if (err.code === 'P2025') {
      res.status(404).json({ error: 'Record not found' })
      return
    }
  }
  // Malformed JSON body
  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Invalid JSON in request body' })
    return
  }

  console.error(err)
  res.status(500).json({ error: isProduction ? 'Something went wrong' : String(err?.message ?? err) })
}
