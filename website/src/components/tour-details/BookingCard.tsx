import { useId, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CalendarDays, MessageCircle, ShieldCheck, Users } from 'lucide-react'
import type { TourPackage } from '../../types'
import { calculateBookingPrice, GST_RATE } from '../../utils/pricing'
import { discountPercent, formatINR } from '../../utils/format'
import { getTodayInputValue } from '../../utils/date'
import Button from '../ui/Button'
import Stepper from '../ui/Stepper'

// Booking box: pick a date + number of guests, see the live price breakdown,
// then continue to checkout (built in Phase 9).
// Initial values come from the homepage search (via the URL) when available.

interface BookingCardProps {
  tour: TourPackage
  initialDate?: string
  initialTravellers?: number
}

export default function BookingCard({ tour, initialDate, initialTravellers }: BookingCardProps) {
  const navigate = useNavigate()
  const id = useId()
  const [today] = useState(getTodayInputValue)

  // Only accept a pre-filled date if it's not in the past.
  const [date, setDate] = useState(() => (initialDate && initialDate >= today ? initialDate : ''))
  const [travellers, setTravellers] = useState(() =>
    Math.min(Math.max(initialTravellers ?? 2, 1), tour.maxGroupSize),
  )
  const [error, setError] = useState<string | null>(null)

  const price = calculateBookingPrice(tour.price, travellers)
  const discount = discountPercent(tour.price, tour.originalPrice)

  const handleBook = () => {
    if (!date) {
      setError('Please choose a departure date.')
      return
    }
    const params = new URLSearchParams({ tour: tour.slug, date, travellers: String(travellers) })
    navigate(`/checkout?${params.toString()}`)
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-lifted ring-1 ring-sand-200/70">
      {/* Price per person */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted">Starting from</p>
          <p className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-forest-700">{formatINR(tour.price)}</span>
            {discount && tour.originalPrice && (
              <span className="text-muted line-through">{formatINR(tour.originalPrice)}</span>
            )}
          </p>
          <p className="text-sm text-muted">per person</p>
        </div>
        {discount && (
          <span className="rounded-full bg-forest-600 px-3 py-1 text-xs font-semibold text-white">
            Save {discount}%
          </span>
        )}
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          handleBook()
        }}
      >
        <div className="rounded-2xl border border-sand-200 p-4 focus-within:border-forest-500">
          <label htmlFor={`${id}-date`} className="filter-label flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-forest-600" aria-hidden="true" />
            Departure date
          </label>
          <input
            id={`${id}-date`}
            type="date"
            min={today}
            value={date}
            onChange={(event) => {
              setDate(event.target.value)
              setError(null)
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className="mt-1 w-full bg-transparent font-medium text-ink outline-none [color-scheme:light]"
          />
        </div>

        <div className="rounded-2xl border border-sand-200 p-4">
          <span id={`${id}-guests`} className="filter-label flex items-center gap-1.5">
            <Users className="size-3.5 text-forest-600" aria-hidden="true" />
            Guests (max {tour.maxGroupSize})
          </span>
          <div className="mt-2">
            <Stepper
              value={travellers}
              min={1}
              max={tour.maxGroupSize}
              onChange={setTravellers}
              labelledBy={`${id}-guests`}
              formatValue={(count) => `${count} ${count === 1 ? 'Guest' : 'Guests'}`}
              decrementLabel="Remove a guest"
              incrementLabel="Add a guest"
            />
          </div>
        </div>

        {/* Live price breakdown */}
        <dl className="space-y-2 border-t border-dashed border-sand-300 pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">
              {formatINR(tour.price)} × {travellers} {travellers === 1 ? 'guest' : 'guests'}
            </dt>
            <dd className="font-medium">{formatINR(price.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">GST ({GST_RATE * 100}%)</dt>
            <dd className="font-medium">{formatINR(price.gst)}</dd>
          </div>
          <div className="flex justify-between border-t border-sand-200 pt-3 text-base">
            <dt className="font-semibold">Total</dt>
            <dd className="font-bold text-forest-700">{formatINR(price.total)}</dd>
          </div>
        </dl>

        {error && (
          <p id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full">
          Book Now
        </Button>
      </form>

      <ul className="mt-5 space-y-2 text-sm text-muted">
        <li className="flex items-center gap-2">
          <ShieldCheck className="size-4 shrink-0 text-forest-600" aria-hidden="true" />
          Free cancellation up to 7 days before departure
        </li>
        <li className="flex items-center gap-2">
          <MessageCircle className="size-4 shrink-0 text-forest-600" aria-hidden="true" />
          <span>
            Questions?{' '}
            <Link
              to={`/contact?tour=${encodeURIComponent(tour.slug)}`}
              className="font-medium text-forest-700 underline-offset-4 hover:underline"
            >
              Send an enquiry
            </Link>
          </span>
        </li>
      </ul>
    </div>
  )
}
