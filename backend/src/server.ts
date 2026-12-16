import { app } from './app.ts'
import { env } from './config/env.ts'
import { prisma } from './lib/prisma.ts'

// Check the database before accepting requests, so a wrong DATABASE_URL fails loudly.
try {
  await prisma.$queryRaw`SELECT 1`
} catch (error) {
  console.error('Could not connect to the database. Check DATABASE_URL in backend/.env.')
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}

const server = app.listen(env.PORT, () => {
  console.log(`API ready at http://localhost:${env.PORT}/api/v1`)
})

const shutdown = () => {
  server.close(() => {
    void prisma.$disconnect().finally(() => process.exit(0))
  })
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
