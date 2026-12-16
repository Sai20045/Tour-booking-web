import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { env } from './config/env.ts'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.ts'
import { adminRouter } from './routes/admin.ts'
import { authRouter } from './routes/auth.ts'
import { publicRouter } from './routes/public.ts'

export const app = express()

app.disable('x-powered-by')
app.set('trust proxy', 1) // correct client IPs for rate limiting behind one proxy
app.use(helmet())
// Only our own front ends may call the API with the admin cookie.
app.use(cors({ origin: env.CORS_ORIGINS, credentials: true }))
app.use(express.json({ limit: '200kb' }))
app.use(cookieParser())

app.get('/api/v1/health', (_req, res) => {
  res.json({ ok: true })
})
app.use('/api/v1', publicRouter)
app.use('/api/v1/auth', authRouter)
app.use('/api/v1/admin', adminRouter)

app.use(notFoundHandler)
app.use(errorHandler)
