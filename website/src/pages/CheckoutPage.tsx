import { useId, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CalendarDays, CircleCheck, MapPinOff, ShieldCheck, Users } from 'lucide-react'
import { createBooking } from '../api/catalog'
import { getApiErrorMessage, getApiFieldErrors } from '../api/client'
import { useCatalog } from '../hooks/useCatalog'
import type { BookingConfirmation, TourPackage } from '../types'
import { formatDate, formatDuration, formatINR } from '../utils/format'
import { calculateBookingPrice, GST_RATE } from '../utils/pricing'
import { getTodayInputValue } from '../utils/date'
import { cn } from '../utils/cn'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import ButtonLink from '../components/ui/ButtonLink'
import EmptyState from '../components/ui/EmptyState'
import PageTitle from '../components/ui/PageTitle'

// /checkout?tour=<slug>&date=YYYY-MM-DD&travellers=N
// The visitor enters their contact details and sends a booking request.
// The backend re-checks everything and calculates the price itself; our team
// then confirms the booking and shares payment details.

export default function CheckoutPage() {
  const [searchParams] = useSearchParams()
  const { tours } = useCatalog()
  const tour = tours.find((item) => item.slug === searchParams.get('tour'))
  const date = searchParams.get('date') ?? ''
  const travellers = Number(searchParams.get('travellers'))
  const [today] = useState(getTodayInputValue)

  const isValidTrip =
    tour &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    date >= today &&
    Number.isInteger(travellers) &&
    travellers >= 1 &&
    travellers <= tour.maxGroupSize

  if (!tour || !isValidTrip) {
    return (
      <Container className="py-24">
        <PageTitle>Checkout</PageTitle>
        <EmptyState
          icon={<MapPinOff />}
          title="Let's pick your trip first"
          message="Choose a tour, a departure date and the number of guests, then press Book Now."
          action={<ButtonLink to={tour ? `/tours/${tour.slug}` : '/tours'}>{tour ? 'Back to the tour' : 'Browse tours'}</ButtonLink>}
        />
      </Container>
    )
  }

  return <CheckoutForm tour={tour} date={date} travellers={travellers} />
}

interface CheckoutFormProps {
  tour: TourPackage
  date: string
  travellers: number
}

function CheckoutForm({ tour, date, travellers }: CheckoutFormProps) {
  const id = useId()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null)

  const price = calculateBookingPrice(tour.price, travellers)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setFieldErrors({})
    try {
      const result = await createBooking({
        tourSlug: tour.slug,
        travelDate: date,
        travellers,
        customerName: name,
        customerEmail: email,
        customerPhone: phone,
        notes: notes || undefined,
      })
      setConfirmation(result)
      window.scrollTo({ top: 0 })
    } catch (err) {
      setError(getApiErrorMessage(err))
      setFieldErrors(getApiFieldErrors(err))
    } finally {
      setIsSubmitting(false)
    }
  }

  if (confirmation) return <BookingConfirmed confirmation={confirmation} />

  return (
    <Container className="py-12 sm:py-16">
      <PageTitle>Checkout</PageTitle>
      <h1 className="text-3xl font-extrabold sm:text-4xl">Complete your booking</h1>
      <p className="mt-2 text-muted">Tell us who's travelling. No payment is taken now.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-describedby={error ? `${id}-error` : undefined}>
          <Field id={`${id}-name`} label="Full name" error={fieldErrors.customerName}>
            <input
              id={`${id}-name`}
              required
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={inputClass(fieldErrors.customerName)}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={`${id}-email`} label="Email" error={fieldErrors.customerEmail}>
              <input
                id={`${id}-email`}
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={inputClass(fieldErrors.customerEmail)}
              />
            </Field>
            <Field id={`${id}-phone`} label="Mobile number" error={fieldErrors.customerPhone}>
              <input
                id={`${id}-phone`}
                type="tel"
                required
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className={inputClass(fieldErrors.customerPhone)}
              />
            </Field>
          </div>
          <Field id={`${id}-notes`} label="Anything we should know? (optional)" error={fieldErrors.notes}>
            <textarea
              id={`${id}-notes`}
              rows={4}
              maxLength={1000}
              placeholder="Dietary needs, room preferences, celebrations…"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className={inputClass(fieldErrors.notes)}
            />
          </Field>

          {error && (
            <p id={`${id}-error`} role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
            {isSubmitting ? 'Sending request…' : `Request booking · ${formatINR(price.total)}`}
          </Button>
          <p className="flex items-start gap-2 text-sm text-muted">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden="true" />
            Our team confirms availability within 24 hours and sends secure payment details by email.
          </p>
        </form>

        {/* Trip summary */}
        <aside className="h-fit rounded-3xl bg-white p-6 shadow-lifted ring-1 ring-slate-200/70 lg:sticky lg:top-24">
          <img src={tour.imageUrl} alt="" className="aspect-[16/9] w-full rounded-2xl object-cover" />
          <h2 className="mt-4 font-sans text-lg font-bold">{tour.title}</h2>
          <p className="text-sm text-muted">{formatDuration(tour.durationDays)}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-muted">
                <CalendarDays className="size-4 text-brand-600" aria-hidden="true" /> Departure
              </dt>
              <dd className="font-medium">{formatDate(date)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="flex items-center gap-2 text-muted">
                <Users className="size-4 text-brand-600" aria-hidden="true" /> Guests
              </dt>
              <dd className="font-medium">{travellers}</dd>
            </div>
          </dl>
          <dl className="mt-4 space-y-2 border-t border-dashed border-slate-300 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">
                {formatINR(tour.price)} × {travellers}
              </dt>
              <dd className="font-medium">{formatINR(price.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">GST ({GST_RATE * 100}%)</dt>
              <dd className="font-medium">{formatINR(price.gst)}</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
              <dt className="font-semibold">Total</dt>
              <dd className="font-bold text-brand-700">{formatINR(price.total)}</dd>
            </div>
          </dl>
          <Link
            to={`/tours/${tour.slug}?startDate=${date}&travellers=${travellers}`}
            className="mt-4 inline-block text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
          >
            Change date or guests
          </Link>
        </aside>
      </div>
    </Container>
  )
}

function BookingConfirmed({ confirmation }: { confirmation: BookingConfirmation }) {
  return (
    <Container className="flex flex-col items-center py-20 text-center sm:py-28">
      <PageTitle>Booking requested</PageTitle>
      <span className="flex size-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <CircleCheck className="size-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">Booking request received</h1>
      <p className="mt-3 max-w-lg text-muted">
        Thank you! Your reference is <strong className="text-ink">{confirmation.reference}</strong>. Our team will
        confirm availability and email you payment details within 24 hours.
      </p>
      <dl className="mt-8 grid w-full max-w-md gap-2 rounded-2xl bg-slate-50 p-5 text-left text-sm">
        <SummaryRow label="Tour" value={confirmation.tourTitle} />
        <SummaryRow label="Departure" value={formatDate(confirmation.travelDate)} />
        <SummaryRow label="Guests" value={String(confirmation.travellers)} />
        <SummaryRow label="Total (incl. GST)" value={formatINR(confirmation.total)} />
      </dl>
      <ButtonLink to="/tours" variant="outline" className="mt-8">
        Explore more tours
      </ButtonLink>
    </Container>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}

const inputClass = (error?: string) =>
  cn(
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-ink outline-none transition-colors',
    'focus:border-brand-500 focus:ring-2 focus:ring-brand-100',
    error ? 'border-red-400' : 'border-slate-200',
  )

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
