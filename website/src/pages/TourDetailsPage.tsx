import type { ReactNode } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  CalendarCheck,
  ChevronRight,
  CircleCheck,
  CircleX,
  Clock,
  Gauge,
  MapPin,
  MapPinOff,
  Sun,
  Users,
} from 'lucide-react'
import type { Difficulty, TourPackage } from '../types'
import { getSimilarTours, getTourBySlug } from '../data/tours'
import { getTourDetails } from '../data/tourDetails'
import { formatDuration } from '../utils/format'
import { cn } from '../utils/cn'
import Container from '../components/ui/Container'
import Rating from '../components/ui/Rating'
import EmptyState from '../components/ui/EmptyState'
import ButtonLink from '../components/ui/ButtonLink'
import TourCard from '../components/tours/TourCard'
import TourGallery from '../components/tour-details/TourGallery'
import ItineraryList from '../components/tour-details/ItineraryList'
import BookingCard from '../components/tour-details/BookingCard'

// /tours/:slug — full details for one tour package.
// useParams() reads the :slug part of the URL; we look the tour up in our
// dummy data (in Phase 6: GET /api/v1/tours/:slug).

export default function TourDetailsPage() {
  const { slug = '' } = useParams()
  const tour = getTourBySlug(slug)

  if (!tour) {
    return (
      <Container className="py-24">
        <title>Tour not found | Wanderly</title>
        <EmptyState
          icon={<MapPinOff />}
          title="Tour not found"
          message="This tour may have been removed or the link is incorrect."
          action={<ButtonLink to="/tours">Browse all tours</ButtonLink>}
        />
      </Container>
    )
  }

  // key={tour.id}: when you click a "similar tour", React Router reuses this
  // same page component. A new key makes React start fresh, so the gallery
  // and booking form reset instead of keeping the previous tour's state.
  return <TourDetailsContent key={tour.id} tour={tour} />
}

const difficultyStyles: Record<Difficulty, string> = {
  Easy: 'bg-forest-50 text-forest-700',
  Moderate: 'bg-amber-50 text-amber-700',
  Challenging: 'bg-red-50 text-red-700',
}

function TourDetailsContent({ tour }: { tour: TourPackage }) {
  const [searchParams] = useSearchParams()
  const details = getTourDetails(tour)
  const similarTours = getSimilarTours(tour)

  // Pre-fill the booking card from the homepage search, e.g. ?startDate=…&travellers=4
  const initialTravellers = Number(searchParams.get('travellers')) || undefined
  const initialDate = searchParams.get('startDate') ?? undefined

  return (
    <>
      <title>{`${tour.title} | Wanderly`}</title>

      <Container className="pt-6 pb-16 sm:pt-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <li>
              <Link to="/" className="hover:text-forest-700">Home</Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="size-4" /></li>
            <li>
              <Link to="/tours" className="hover:text-forest-700">Tours</Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="size-4" /></li>
            <li aria-current="page" className="truncate font-medium text-ink">{tour.title}</li>
          </ol>
        </nav>

        {/* Title block */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700">
              {tour.category}
            </span>
            <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', difficultyStyles[tour.difficulty])}>
              {tour.difficulty}
            </span>
          </div>
          <h1 className="mt-3 text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">{tour.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-muted">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4 text-forest-600" aria-hidden="true" />
              {tour.location}
            </span>
            <Rating value={tour.rating} reviewCount={tour.reviewCount} />
          </div>
        </header>

        <div className="mt-8">
          <TourGallery images={details.gallery} title={tour.title} />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
          {/* Booking card: first on mobile (so price + Book Now are easy to reach),
              sticky in the right column on desktop. */}
          <aside id="booking" className="lg:sticky lg:top-24 lg:order-last lg:self-start">
            <BookingCard tour={tour} initialDate={initialDate} initialTravellers={initialTravellers} />
          </aside>

          <div className="min-w-0 space-y-12">
            {/* Quick facts */}
            <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-sand-50 p-5 sm:grid-cols-4">
              <Fact icon={<Clock />} label="Duration" value={formatDuration(tour.durationDays)} />
              <Fact icon={<Users />} label="Group size" value={`Up to ${tour.maxGroupSize}`} />
              <Fact icon={<Gauge />} label="Difficulty" value={tour.difficulty} />
              <Fact icon={<Sun />} label="Best time" value={details.bestTime} />
            </dl>

            <DetailSection title="Overview">
              <p className="leading-relaxed text-muted">{details.overview}</p>
              <p className="mt-4 flex items-center gap-2 text-sm text-ink">
                <CalendarCheck className="size-4 text-forest-600" aria-hidden="true" />
                Starts in <strong>{details.startCity}</strong> · Ends in <strong>{details.endCity}</strong>
              </p>
            </DetailSection>

            <DetailSection title="Highlights">
              <ul className="grid gap-3 sm:grid-cols-2">
                {tour.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 size-5 shrink-0 text-forest-600" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection title="Itinerary">
              <ItineraryList days={details.itinerary} />
            </DetailSection>

            <DetailSection title="What's included">
              <div className="grid gap-6 sm:grid-cols-2">
                <IncludeList title="Included" items={details.inclusions} included />
                <IncludeList title="Not included" items={details.exclusions} included={false} />
              </div>
            </DetailSection>

            <DetailSection title="Good to know">
              <ul className="list-disc space-y-2 pl-5 text-muted marker:text-forest-600">
                <li>Prices are per person on twin-sharing basis and include 5% GST at checkout.</li>
                <li>Free cancellation up to 7 days before departure; 50% refund within 7 days.</li>
                <li>Carry a valid government photo ID (Aadhaar, passport or driving licence).</li>
                <li>Itinerary may change slightly due to weather or local conditions.</li>
              </ul>
            </DetailSection>
          </div>
        </div>
      </Container>

      {/* Similar tours */}
      {similarTours.length > 0 && (
        <section className="bg-sand-50 py-16 sm:py-20">
          <Container>
            <h2 className="text-3xl font-semibold">You might also like</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similarTours.map((similar) => (
                <TourCard key={similar.id} tour={similar} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}

// ---------- Small presentational helpers used only on this page ----------

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 text-2xl font-semibold sm:text-3xl">{title}</h2>
      {children}
    </section>
  )
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted uppercase [&_svg]:size-4 [&_svg]:text-forest-600">
        {icon}
        {label}
      </dt>
      <dd className="text-sm font-semibold text-ink">{value}</dd>
    </div>
  )
}

function IncludeList({ title, items, included }: { title: string; items: string[]; included: boolean }) {
  const Icon = included ? CircleCheck : CircleX
  return (
    <div className="rounded-2xl border border-sand-200 p-5">
      <h3 className="font-sans text-base font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <Icon
              className={cn('mt-0.5 size-4 shrink-0', included ? 'text-forest-600' : 'text-red-500')}
              aria-hidden="true"
            />
            <span className="text-ink">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
