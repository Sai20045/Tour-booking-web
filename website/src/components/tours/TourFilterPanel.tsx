import { useId } from 'react'
import { Search } from 'lucide-react'
import { useCatalog } from '../../hooks/useCatalog'
import { formatINR } from '../../utils/format'
import { cn } from '../../utils/cn'
import {
  durationOptions,
  PRICE_MAX,
  PRICE_MIN,
  PRICE_STEP,
  tourCategories,
  type TourFilters,
} from '../../utils/tourFilters'

// Sidebar of filters for the Tours page. It holds NO state of its own:
// the current values come in via `filters`, and every change is reported
// with onChange(key, value). The page decides how to store them (in the URL).
// This "controlled component" pattern keeps one source of truth.

export type FilterKey = 'q' | 'destination' | 'category' | 'duration' | 'maxPrice'

interface TourFilterPanelProps {
  filters: TourFilters
  onChange: (key: FilterKey, value: string | null) => void
  onReset: () => void
}

export default function TourFilterPanel({ filters, onChange, onReset }: TourFilterPanelProps) {
  const id = useId()
  const { destinations } = useCatalog()
  const priceValue = filters.maxPrice ?? PRICE_MAX

  return (
    <div className="space-y-7 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-slate-200/70 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-lg font-bold">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
        >
          Reset all
        </button>
      </div>

      {/* Keyword search */}
      <div>
        <label htmlFor={`${id}-q`} className="filter-label">
          Search
        </label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id={`${id}-q`}
            type="search"
            placeholder="Tour name or place"
            value={filters.query}
            onChange={(event) => onChange('q', event.target.value || null)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-9 text-sm outline-none transition-colors focus:border-brand-500 focus:bg-white"
          />
        </div>
      </div>

      {/* Destination */}
      <div>
        <label htmlFor={`${id}-destination`} className="filter-label">
          Destination
        </label>
        <select
          id={`${id}-destination`}
          value={filters.destination}
          onChange={(event) => onChange('destination', event.target.value || null)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition-colors focus:border-brand-500 focus:bg-white"
        >
          <option value="">All destinations</option>
          {/* If the user typed a custom place in the homepage search, keep it selectable */}
          {filters.destination && !destinations.some((d) => d.name === filters.destination) && (
            <option value={filters.destination}>“{filters.destination}”</option>
          )}
          {destinations.map((destination) => (
            <option key={destination.id} value={destination.name}>
              {destination.name}
            </option>
          ))}
        </select>
      </div>

      {/* Category chips */}
      <fieldset>
        <legend className="filter-label">Trip type</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {tourCategories.map((category) => {
            const isActive = filters.category === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange('category', isActive ? null : category)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-slate-300 text-ink hover:border-brand-500 hover:text-brand-700',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* Duration */}
      <fieldset>
        <legend className="filter-label">Duration</legend>
        <div className="mt-3 space-y-2">
          {[{ value: '', label: 'Any length' }, ...durationOptions].map((option) => (
            <label key={option.value || 'any'} className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="radio"
                name={`${id}-duration`}
                value={option.value}
                checked={(filters.duration ?? '') === option.value}
                onChange={() => onChange('duration', option.value || null)}
                className="size-4 accent-brand-600"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Max price */}
      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor={`${id}-price`} className="filter-label">
            Max price
          </label>
          <span className="text-sm font-semibold text-brand-700">
            {priceValue >= PRICE_MAX ? 'Any' : formatINR(priceValue)}
          </span>
        </div>
        <input
          id={`${id}-price`}
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={PRICE_STEP}
          value={priceValue}
          onChange={(event) => {
            const value = Number(event.target.value)
            onChange('maxPrice', value >= PRICE_MAX ? null : String(value))
          }}
          className="mt-3 w-full accent-brand-600"
        />
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>{formatINR(PRICE_MIN)}</span>
          <span>{formatINR(PRICE_MAX)}+</span>
        </div>
      </div>
    </div>
  )
}
