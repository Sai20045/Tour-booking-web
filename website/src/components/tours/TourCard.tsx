import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, MapPin, Star, Users } from 'lucide-react'
import type { TourPackage } from '../../types'
import { discountPercent, formatDuration, formatINR } from '../../utils/format'

// Card for one tour package: photo, badges, key facts, rating and ₹ price.
// Uses the same "stretched link" pattern as DestinationCard (see comment there).

interface TourCardProps {
  tour: TourPackage
  // Optional query string to carry trip details (dates/guests) to the details page.
  linkSearch?: string
}

export default function TourCard({ tour, linkSearch }: TourCardProps) {
  const discount = discountPercent(tour.price, tour.originalPrice)

  return (
    <article className="group relative flex h-full flex-col rounded-3xl bg-white p-2.5 shadow-soft ring-1 ring-slate-200/70 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lifted">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
        <img
          src={tour.imageUrl}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-slate-950/50 to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink backdrop-blur-sm">
          {tour.category}
        </span>
        {discount && (
          <span className="absolute top-3 right-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white shadow-glow">
            {discount}% OFF
          </span>
        )}
        <p className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-slate-950/50 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
          {tour.rating.toFixed(1)}
          <span className="sr-only">out of 5,</span>
          <span className="font-medium text-white/80">({tour.reviewCount.toLocaleString('en-IN')} reviews)</span>
        </p>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
        <p className="flex items-center gap-1 text-xs font-semibold text-muted">
          <MapPin className="size-3.5 shrink-0 text-brand-600" aria-hidden="true" />
          <span className="truncate">{tour.location}</span>
        </p>

        <h3 className="mt-1.5 text-lg leading-snug font-bold text-ink">
          <Link
            to={{ pathname: `/tours/${tour.slug}`, search: linkSearch }}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-3xl after:focus-visible:outline-2 after:focus-visible:outline-brand-600"
          >
            {tour.title}
          </Link>
        </h3>

        <ul className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
          <li className="flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
            <Clock className="size-3.5" aria-hidden="true" />
            {formatDuration(tour.durationDays)}
          </li>
          <li className="flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1">
            <Users className="size-3.5" aria-hidden="true" />
            Up to {tour.maxGroupSize}
          </li>
        </ul>

        {/* mt-auto pushes the price row to the bottom so cards in a row line up */}
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-dashed border-slate-200 pt-4">
            <div>
              <p className="text-xs font-medium text-muted">From</p>
              <p className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-ink">{formatINR(tour.price)}</span>
                {discount && tour.originalPrice && (
                  <span className="text-sm text-muted line-through">{formatINR(tour.originalPrice)}</span>
                )}
              </p>
              <p className="text-xs text-muted">per person</p>
            </div>
            {/* pointer-events-none: this is animated (transform), which would place it
                ABOVE the stretched link and swallow clicks. Let clicks pass through. */}
            <span
              aria-hidden="true"
              className="pointer-events-none flex size-11 items-center justify-center rounded-full bg-slate-950 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand-600"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
