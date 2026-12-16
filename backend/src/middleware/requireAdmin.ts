import type { RequestHandler } from 'express'
import { AUTH_COOKIE, verifyAdminToken } from '../lib/auth.ts'
import { prisma } from '../lib/prisma.ts'

declare module 'express-serve-static-core' {
  interface Request {
    admin?: { id: string; email: string; name: string }
  }
}

// Protects admin routes: a valid, unexpired JWT cookie for an admin that still
// exists in the database. Otherwise 401.
export const requireAdmin: RequestHandler = async (req, res, next) => {
  const payload = verifyAdminToken(req.cookies?.[AUTH_COOKIE])
  if (!payload) {
    res.status(401).json({ error: 'Please sign in' })
    return
  }
  const admin = await prisma.admin.findUnique({
    where: { id: payload.sub },
    select: { id: true, email: true, name: true },
  })
  if (!admin) {
    res.status(401).json({ error: 'Please sign in' })
    return
  }
  req.admin = admin
  next()
}
