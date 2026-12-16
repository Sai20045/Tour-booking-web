import type { Prisma } from '../generated/prisma/client.ts'
import { prisma } from './prisma.ts'
import { SITE_CONTENT_KEYS, siteContentDefaults, siteContentSchemas, type SiteContentKey } from './siteContent.ts'

// Reads every section. A missing row, or a stored value that no longer matches
// its schema, falls back to the default so the website always has text to show.
export async function readAllSiteContent() {
  const rows = await prisma.siteContent.findMany()
  const content: Record<string, unknown> = {}
  for (const key of SITE_CONTENT_KEYS) {
    const stored = rows.find((row) => row.key === key)
    const parsed = stored ? siteContentSchemas[key].safeParse(stored.data) : null
    content[key] = parsed?.success ? parsed.data : siteContentDefaults[key]
  }
  return content as typeof siteContentDefaults
}

export async function saveSiteContent(key: SiteContentKey, input: unknown) {
  const data = siteContentSchemas[key].parse(input) as Prisma.InputJsonValue
  await prisma.siteContent.upsert({ where: { key }, update: { data }, create: { key, data } })
  return data
}
