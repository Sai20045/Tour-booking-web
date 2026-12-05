import type { TourCategory, TourPackage } from '../types'

// Filtering & sorting rules for the Tours page.
// Filters live in the URL (?category=Beach&sort=price-asc) so results can be
// bookmarked/shared. These pure functions turn URL params into a filter object
// and apply it — no React here, which makes them easy to test.

export const tourCategories: TourCategory[] = [
  'Heritage',
  'Adventure',
  'Beach',
  'Nature',
  'Spiritual',
  'Honeymoon',
  'Family',
]

export const durationOptions = [
  { value: 'short', label: '1–3 days', min: 1, max: 3 },
  { value: 'medium', label: '4–6 days', min: 4, max: 6 },
  { value: 'long', label: '7+ days', min: 7, max: Number.POSITIVE_INFINITY },
] as const
export type DurationFilter = (typeof durationOptions)[number]['value']

export const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Top rated' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'duration', label: 'Duration: shortest first' },
] as const
export type SortOption = (typeof sortOptions)[number]['value']

export const PRICE_MIN = 5000
export const PRICE_MAX = 50000
export const PRICE_STEP = 1000

export interface TourFilters {
  query: string
  destination: string
  category: TourCategory | null
  duration: DurationFilter | null
  maxPrice: number | null
  travellers: number | null
  sort: SortOption
}

// Type guard: is `value` one of the allowed strings? Protects us from
// hand-edited URLs like ?sort=banana.
function isOneOf<T extends string>(value: string | null, options: readonly T[]): value is T {
  return value !== null && (options as readonly string[]).includes(value)
}

function parsePositiveInt(value: string | null): number | null {
  if (!value) return null
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : null
}

export function parseTourFilters(params: URLSearchParams): TourFilters {
  const category = params.get('category')
  const duration = params.get('duration')
  const sort = params.get('sort')

  return {
    query: params.get('q') ?? '',
    destination: params.get('destination') ?? '',
    category: isOneOf(category, tourCategories) ? category : null,
    duration: isOneOf(duration, durationOptions.map((option) => option.value)) ? duration : null,
    maxPrice: parsePositiveInt(params.get('maxPrice')),
    travellers: parsePositiveInt(params.get('travellers')),
    sort: isOneOf(sort, sortOptions.map((option) => option.value)) ? sort : 'popular',
  }
}

const comparators: Record<SortOption, (a: TourPackage, b: TourPackage) => number> = {
  popular: (a, b) => b.reviewCount - a.reviewCount,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  duration: (a, b) => a.durationDays - b.durationDays,
}

export function filterAndSortTours(tours: TourPackage[], filters: TourFilters): TourPackage[] {
  const query = filters.query.trim().toLowerCase()
  const destination = filters.destination.trim().toLowerCase()
  const durationRange = durationOptions.find((option) => option.value === filters.duration)

  const matches = tours.filter((tour) => {
    if (query) {
      const searchable = [tour.title, tour.location, tour.destinationName, tour.category]
      if (!searchable.some((text) => text.toLowerCase().includes(query))) return false
    }
    if (
      destination &&
      !tour.destinationName.toLowerCase().includes(destination) &&
      !tour.location.toLowerCase().includes(destination)
    ) {
      return false
    }
    if (filters.category && tour.category !== filters.category) return false
    if (durationRange && (tour.durationDays < durationRange.min || tour.durationDays > durationRange.max)) {
      return false
    }
    if (filters.maxPrice !== null && tour.price > filters.maxPrice) return false
    if (filters.travellers !== null && tour.maxGroupSize < filters.travellers) return false
    return true
  })

  // filter() already returned a new array, so sorting it doesn't mutate the original data.
  return matches.sort(comparators[filters.sort])
}

// How many filters the user has set (shown as a badge on the mobile "Filters" button).
export function countActiveFilters(filters: TourFilters): number {
  return [
    filters.query,
    filters.destination,
    filters.category,
    filters.duration,
    filters.maxPrice,
  ].filter(Boolean).length
}
