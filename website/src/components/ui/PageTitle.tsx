import { useSiteContent } from '../../hooks/useCatalog'

// Sets the browser tab title as "<page> | <site name>".
// With no children it shows the homepage title: "<site name> – <tagline>".
export default function PageTitle({ children }: { children?: string }) {
  const { general } = useSiteContent()
  const title = children
    ? `${children} | ${general.siteName}`
    : `${general.siteName} – ${general.tagline} | Tour Packages Across India`
  return <title>{title}</title>
}
