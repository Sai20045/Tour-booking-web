import { useRouteLoaderData } from 'react-router-dom'
import type { Catalog } from '../api/catalog'
import type { SiteContent } from '../types'

// Tours, destinations and website text from the database. They're loaded once
// by the root route's loader (see router.tsx), so every page can read them instantly.
export function useCatalog(): Catalog {
  const catalog = useRouteLoaderData('root') as Catalog | undefined
  if (!catalog) throw new Error('useCatalog must be used inside the root route')
  return catalog
}

// Editable website text (site name, homepage hero, footer, About page).
export function useSiteContent(): SiteContent {
  return useCatalog().content
}
