import path from 'node:path'
import { config } from 'dotenv'
import { defineConfig, env } from 'prisma/config'

const root = process.cwd()
config({ path: path.join(root, '.env.local') })
config({ path: path.join(root, '.env') })

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'node prisma/seed.js',
  },
  datasource: {
    provider: 'postgresql',
    // Use fallback URL for build-time Prisma generation when DATABASE_URL not available
    url: env.optionalString('DATABASE_URL') || 'postgresql://user:password@localhost:5432/db?schema=public',
    directUrl: env.optionalString('DIRECT_URL') || 'postgresql://user:password@localhost:5432/db',
  },
})
