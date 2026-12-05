import { useId, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, MapPin, Minus, Plus, Search, Users } from 'lucide-react'
import { destinations } from '../../data/destinations'
import { getTodayInputValue } from '../../utils/date'
import Button from '../ui/Button'

// Tour search form: destination, departure/return dates and number of travellers.
// On submit it navigates to /tours with the search in the URL, e.g.
//   /tours?destination=Bali&startDate=2027-03-01&endDate=2027-03-08&travellers=2
// Putting filters in the URL means search results can be bookmarked and shared,
// and the Tours page (built later) just reads them from the URL.

const MIN_TRAVELLERS = 1
const MAX_TRAVELLERS = 20

export default function TourSearchForm() {
  const navigate = useNavigate()
  const id = useId() // unique ids so <label htmlFor> matches the right <input>

  // Lazy initializer: today's date is calculated once, not on every render.
  const [today] = useState(getTodayInputValue)
  const [destination, setDestination] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [travellers, setTravellers] = useState(2)
  const [error, setError] = useState<string | null>(null)

  const handleStartDateChange = (value: string) => {
    setStartDate(value)
    setError(null)
    // "YYYY-MM-DD" strings sort correctly as text, so < works for comparing dates.
    if (endDate && value && endDate < value) setEndDate('')
  }

  const handleSearch = () => {
    if (startDate && endDate && endDate < startDate) {
      setError('Return date must be on or after the departure date.')
      return
    }

    const params = new URLSearchParams()
    if (destination.trim()) params.set('destination', destination.trim())
    if (startDate) params.set('startDate', startDate)
    if (endDate) params.set('endDate', endDate)
    params.set('travellers', String(travellers))

    navigate(`/tours?${params.toString()}`)
  }

  const inputClass =
    'mt-1 w-full bg-transparent text-base font-medium text-ink outline-none placeholder:font-normal placeholder:text-muted/70 [color-scheme:light]'

  return (
    <form
      aria-label="Search tours"
      onSubmit={(event) => {
        event.preventDefault()
        handleSearch()
      }}
      className="rounded-3xl bg-white p-3 shadow-lifted ring-1 ring-sand-200/70 sm:p-4"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="grid flex-1 gap-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-sand-200">
          {/* Destination — free text with suggestions from our destinations list */}
          <SearchField label="Destination" htmlFor={`${id}-destination`} icon={<MapPin />}>
            <input
              id={`${id}-destination`}
              type="text"
              list={`${id}-destination-options`}
              placeholder="Where in India?"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              className={inputClass}
              autoComplete="off"
            />
            <datalist id={`${id}-destination-options`}>
              {destinations.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.state}
                </option>
              ))}
            </datalist>
          </SearchField>

          <SearchField label="Departure" htmlFor={`${id}-start`} icon={<CalendarDays />}>
            <input
              id={`${id}-start`}
              type="date"
              min={today}
              value={startDate}
              onChange={(event) => handleStartDateChange(event.target.value)}
              className={inputClass}
            />
          </SearchField>

          <SearchField label="Return" htmlFor={`${id}-end`} icon={<CalendarDays />}>
            <input
              id={`${id}-end`}
              type="date"
              min={startDate || today}
              value={endDate}
              onChange={(event) => {
                setEndDate(event.target.value)
                setError(null)
              }}
              className={inputClass}
            />
          </SearchField>

          {/* Travellers — a +/- stepper is quicker than typing on mobile */}
          <SearchField label="Travellers" labelId={`${id}-travellers`} icon={<Users />}>
            <div
              role="group"
              aria-labelledby={`${id}-travellers`}
              className="mt-1 flex items-center justify-between gap-3"
            >
              <StepperButton
                label="Remove a traveller"
                disabled={travellers <= MIN_TRAVELLERS}
                onClick={() => setTravellers((count) => Math.max(MIN_TRAVELLERS, count - 1))}
              >
                <Minus className="size-4" />
              </StepperButton>
              <output aria-live="polite" className="text-base font-medium text-ink">
                {travellers} {travellers === 1 ? 'Guest' : 'Guests'}
              </output>
              <StepperButton
                label="Add a traveller"
                disabled={travellers >= MAX_TRAVELLERS}
                onClick={() => setTravellers((count) => Math.min(MAX_TRAVELLERS, count + 1))}
              >
                <Plus className="size-4" />
              </StepperButton>
            </div>
          </SearchField>
        </div>

        <Button type="submit" size="lg" className="w-full lg:h-14 lg:w-auto lg:px-8">
          <Search className="size-5" aria-hidden="true" />
          Search
        </Button>
      </div>

      {error && (
        <p role="alert" className="mt-3 px-4 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </form>
  )
}

// ---------- Small building blocks used only by this form ----------

interface SearchFieldProps {
  label: string
  icon: ReactNode
  children: ReactNode
  htmlFor?: string // for fields with a single input
  labelId?: string // for grouped controls (the stepper)
}

function SearchField({ label, icon, children, htmlFor, labelId }: SearchFieldProps) {
  const labelClass =
    'flex items-center gap-1.5 text-xs font-semibold tracking-wider text-muted uppercase [&_svg]:size-3.5 [&_svg]:text-forest-600'

  return (
    <div className="rounded-2xl px-4 py-3 transition-colors focus-within:bg-sand-50 hover:bg-sand-50 lg:rounded-none lg:first:rounded-l-2xl lg:last:rounded-r-2xl">
      {htmlFor ? (
        <label htmlFor={htmlFor} className={labelClass}>
          {icon}
          {label}
        </label>
      ) : (
        <span id={labelId} className={labelClass}>
          {icon}
          {label}
        </span>
      )}
      {children}
    </div>
  )
}

interface StepperButtonProps {
  label: string
  disabled: boolean
  onClick: () => void
  children: ReactNode
}

function StepperButton({ label, disabled, onClick, children }: StepperButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex size-8 items-center justify-center rounded-full border border-sand-300 text-ink transition-colors hover:border-forest-600 hover:text-forest-700 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  )
}
