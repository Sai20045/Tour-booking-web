import { PrismaPg } from '@prisma/adapter-pg'
import { env } from '../config/env.ts'
import { PrismaClient } from '../generated/prisma/client.ts'

// One shared database client for the whole app (each client holds a connection pool).
export const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: env.DATABASE_URL }),
})
