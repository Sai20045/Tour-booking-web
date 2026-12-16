import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CalendarDays, SearchX, SlidersHorizontal, Users, X } from 'lucide-react'
import { useCatalog } from '../hooks/useCatalog'
import { unsplash } from '../utils/images'
import { formatDate } from '../utils/format'
import { cn } from '../utils/cn'
import {
  countActiveFilters,
  filterAndSortTours,
  parseTourFilters,
  sortOptions,
} from '../utils/tourFilters'
import Container from '../components/ui/Container'
import PageHeader from '../components/ui/PageHeader'
import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import TourCard from '../components/tours/TourCard'
import TourFilterPanel, { type FilterKey } from '../components/tours/TourFilterPanel'
import PageTitle from '../components/ui/PageTitle'

// /tours — all tour packages with filters + sorting.
//
// The URL is the "single source of truth" for filters:
//   /tours?destination=Kerala&category=Nature&sort=price-asc
// We read it with useSearchParams(), derive the filter object, and compute the
// results. Changing a filter just rewrites the URL; React re-renders from it.
// This is also how the homepage search bar hands its values to this page.

export default function ToursPage() {
  const { tours } = useCatalog()
  const [searchParams, setSearchParams] = useSearchParams()
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // useMemo: only recompute when the URL changes, not on every render.
  const filters = useMemo(() => parseTourFilters(searchParams), [searchParams])
  const results = useMemo(() => filterAndSortTours(tours, filters), [tours, filters])
  const activeFilterCount = countActiveFilters(filters)

  const startDate = searchParams.get('startDate')
  const endDate = searchParams.get('endDate')
  const hasTripDetails = Boolean(startDate || endDate || filters.travellers)

  // Carry the trip details into each tour's link so its booking box is pre-filled.
  const tripSearch = new URLSearchParams()
  if (startDate) tripSearch.set('startDate', startDate)
  if (filters.travellers) tripSearch.set('travellers', String(filters.travellers))
  const tourLinkSearch = tripSearch.size > 0 ? `?${tripSearch.toString()}` : undefined

  const updateParam = (key: FilterKey | 'sort', value: string | null) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true }, // don't add a browser-history entry for every click
    )
  }

  // Reset filters but keep the trip details (dates/travellers) from the homepage search.
  const resetFilters = () => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams()
        for (const key of ['startDate', 'endDate', 'travellers']) {
          const value = previous.get(key)
          if (value) next.set(key, value)
        }
        return next
      },
      { replace: true },
    )
  }

  const clearTripDetails = () => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        next.delete('startDate')
        next.delete('endDate')
        next.delete('travellers')
        return next
      },
      { replace: true },
    )
  }

  return (
    <>
      <PageTitle>Tour Packages in India</PageTitle>

      <PageHeader
        breadcrumb="Tours"
        eyebrow="Tour packages"
        title="Find your perfect India tour"
        subtitle="Heritage trails, Himalayan adventures, beach escapes and spiritual journeys — all with transparent per-person pricing."
        imageUrl={unsplash('1590050752117-238cb0fb12b1', 1600)}
        imageAlt="Canoe gliding through palm-fringed Kerala backwaters at sunset"
      />

      <section className="py-14 sm:py-16">
        <Container>
          {/* Trip details carried over from the homepage search */}
          {hasTripDetails && (
            <div className="mb-8 flex flex-wrap items-center gap-3 rounded-2xl bg-brand-50 px-5 py-4 text-sm text-slate-950">
              <span className="font-semibold">Your trip:</span>
              {(startDate || endDate) && (
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="size-4 text-brand-600" aria-hidden="true" />
                  {startDate ? formatDate(startDate) : 'Flexible'} – {endDate ? formatDate(endDate) : 'Flexible'}
                </span>
              )}
              {filters.travellers && (
                <span className="flex items-center gap-1.5">
                  <Users className="size-4 text-brand-600" aria-hidden="true" />
                  {filters.travellers} {filters.travellers === 1 ? 'guest' : 'guests'}
                  <span className="text-brand-700/70">(showing tours that fit your group)</span>
                </span>
              )}
              <button
                type="button"
                onClick={clearTripDetails}
                className="ml-auto flex items-center gap-1 font-medium text-brand-700 hover:underline"
              >
                <X className="size-4" aria-hidden="true" />
                Clear
              </button>
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            {/* Sidebar: always visible on desktop, toggled on mobile */}
            <aside
              id="tour-filters"
              aria-label="Tour filters"
              className={cn('lg:sticky lg:top-24 lg:block lg:self-start', showMobileFilters ? 'block' : 'hidden')}
            >
              <TourFilterPanel filters={filters} onChange={updateParam} onReset={resetFilters} />
            </aside>

            <div>
              {/* Results toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted" aria-live="polite">
                  <span className="font-semibold text-ink">{results.length}</span>{' '}
                  {results.length === 1 ? 'tour' : 'tours'} found
                </p>

                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="lg:hidden"
                    aria-expanded={showMobileFilters}
                    aria-controls="tour-filters"
                    onClick={() => setShowMobileFilters((open) => !open)}
                  >
                    <SlidersHorizontal className="size-4" aria-hidden="true" />
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand-600 text-xs text-white">
                        {activeFilterCount}
                      </span>
                    )}
                  </Button>

                  <label htmlFor="tour-sort" className="sr-only">
                    Sort tours
                  </label>
                  <select
                    id="tour-sort"
                    value={filters.sort}
                    onChange={(event) =>
                      updateParam('sort', event.target.value === 'popular' ? null : event.target.value)
                    }
                    className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium outline-none focus:border-brand-500"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {results.length > 0 ? (
                <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {results.map((tour) => (
                    <TourCard key={tour.id} tour={tour} linkSearch={tourLinkSearch} />
                  ))}
                </div>
              ) : (
                <div className="mt-6">
                  <EmptyState
                    icon={<SearchX />}
                    title="No tours match your filters"
                    message="Try widening your price range, choosing another trip type or clearing the filters."
                    action={
                      <Button variant="outline" onClick={resetFilters}>
                        Reset filters
                      </Button>
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
