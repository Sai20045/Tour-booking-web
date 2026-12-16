import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MapPinOff, Search } from 'lucide-react'
import { useCatalog } from '../hooks/useCatalog'
import { regions, type Region } from '../types'
import { unsplash } from '../utils/images'
import { cn } from '../utils/cn'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import CtaBanner from '../components/ui/CtaBanner'
import DestinationCard from '../components/destinations/DestinationCard'
import PageTitle from '../components/ui/PageTitle'

// /destinations — browse all destinations, filter by region, search by name/state.
// The region lives in the URL (?region=Himalayas) so it survives refresh and can be
// linked to; the text search is local state because it changes on every keystroke.

function isRegion(value: string | null): value is Region {
  return value !== null && (regions as readonly string[]).includes(value)
}

export default function DestinationsPage() {
  const { destinations } = useCatalog()
  const [searchParams, setSearchParams] = useSearchParams()
  const regionParam = searchParams.get('region')
  const activeRegion = isRegion(regionParam) ? regionParam : null
  const [query, setQuery] = useState('')

  const setRegion = (region: Region | null) => {
    setSearchParams(region ? { region } : {}, { replace: true })
  }

  const normalizedQuery = query.trim().toLowerCase()
  const visibleDestinations = destinations.filter((destination) => {
    if (activeRegion && destination.region !== activeRegion) return false
    if (!normalizedQuery) return true
    return [destination.name, destination.state, destination.description].some((text) =>
      text.toLowerCase().includes(normalizedQuery),
    )
  })

  const clearFilters = () => {
    setQuery('')
    setRegion(null)
  }

  return (
    <>
      <PageTitle>Destinations in India</PageTitle>

      <PageHeader
        breadcrumb="Destinations"
        eyebrow="Explore India"
        title="Destinations across India"
        subtitle="From the Himalayas to the Andaman Sea — pick a place and discover handpicked tours with local experts."
        imageUrl={unsplash('1605649487212-47bdab064df7', 1600)}
        imageAlt="Forested Himalayan mountain range under a clear sky"
      />

      <section className="py-14 sm:py-16">
        <Container>
          {/* Toolbar: region chips + search */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="group" aria-label="Filter by region" className="flex flex-wrap gap-2">
              {[null, ...regions].map((region) => {
                const isActive = activeRegion === region
                return (
                  <button
                    key={region ?? 'all'}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setRegion(region)}
                    className={cn(
                      'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-slate-300 bg-white text-ink hover:border-brand-500 hover:text-brand-700',
                    )}
                  >
                    {region ?? 'All regions'}
                  </button>
                )
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                aria-label="Search destinations"
                placeholder="Search by name or state"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="w-full rounded-full border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm outline-none transition-colors focus:border-brand-500"
              />
            </div>
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            Showing {visibleDestinations.length} of {destinations.length} destinations
          </p>

          {visibleDestinations.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visibleDestinations.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  tourCount={destination.tourCount}
                  showDescription
                />
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                icon={<MapPinOff />}
                title="No destinations found"
                message="Try a different name or region — or clear the filters to see everything."
                action={
                  <Button variant="outline" onClick={clearFilters}>
                    Clear filters
                  </Button>
                }
              />
            </div>
          )}
        </Container>
      </section>

      <CtaBanner
        title="Can't decide where to go?"
        subtitle="Tell us what you love — mountains, beaches, temples or food — and our travel experts will plan the perfect India trip for you."
      />
    </>
  )
}
