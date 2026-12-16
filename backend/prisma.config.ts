import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

// Prisma CLI settings. The database URL comes from backend/.env (never committed).
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
})
