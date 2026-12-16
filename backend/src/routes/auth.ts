import { randomBytes } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { AUTH_COOKIE, authCookieOptions, signAdminToken } from '../lib/auth.ts'
import { prisma } from '../lib/prisma.ts'
import { loginSchema } from '../lib/validation.ts'
import { requireAdmin } from '../middleware/requireAdmin.ts'

export const authRouter = Router()

// Slows down password guessing: 10 failed attempts per 15 minutes per IP.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Too many sign-in attempts. Please wait 15 minutes and try again.' },
})

// A bcrypt hash of a random string, made once at start-up with the same cost
// as real hashes. Comparing against it when the email is unknown makes
// "wrong email" take as long as "wrong password", so response times don't
// reveal which admin emails exist.
const DUMMY_HASH = bcrypt.hashSync(randomBytes(32).toString('hex'), 12)

authRouter.post('/login', loginLimiter, async (req, res) => {
  const { email, password } = loginSchema.parse(req.body)

  const admin = await prisma.admin.findUnique({ where: { email } })
  const passwordOk = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH)

  if (!admin || !passwordOk) {
    // Same message either way: never say whether the email exists.
    res.status(401).json({ error: 'Incorrect email or password' })
    return
  }

  const token = signAdminToken({ sub: admin.id, email: admin.email })
  res.cookie(AUTH_COOKIE, token, authCookieOptions())
  res.json({ admin: { id: admin.id, email: admin.email, name: admin.name } })
})

authRouter.post('/logout', (_req, res) => {
  res.clearCookie(AUTH_COOKIE, authCookieOptions())
  res.status(204).end()
})

// Who is signed in? The admin app calls this on load to restore the session.
authRouter.get('/me', requireAdmin, (req, res) => {
  res.json({ admin: req.admin })
})
