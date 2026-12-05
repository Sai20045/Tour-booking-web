import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Users } from 'lucide-react'
import type { TourPackage } from '../../types'
import { discountPercent, formatDuration, formatINR } from '../../utils/format'
import Rating from '../ui/Rating'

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
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-sand-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        <img
          src={tour.imageUrl}
          alt=""
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-700 backdrop-blur-sm">
          {tour.category}
        </span>
        {discount && (
          <span className="absolute top-4 right-4 rounded-full bg-forest-600 px-3 py-1 text-xs font-semibold text-white">
            {discount}% OFF
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1 text-sm text-muted">
          <MapPin className="size-3.5 shrink-0 text-forest-600" aria-hidden="true" />
          <span className="truncate">{tour.location}</span>
        </p>

        <h3 className="mt-2 font-display text-xl leading-snug font-semibold text-ink">
          <Link
            to={{ pathname: `/tours/${tour.slug}`, search: linkSearch }}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-2xl after:focus-visible:outline-2 after:focus-visible:outline-forest-600"
          >
            {tour.title}
          </Link>
        </h3>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
          <li className="flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" />
            {formatDuration(tour.durationDays)}
          </li>
          <li className="flex items-center gap-1.5">
            <Users className="size-4" aria-hidden="true" />
            Up to {tour.maxGroupSize}
          </li>
        </ul>

        <Rating value={tour.rating} reviewCount={tour.reviewCount} className="mt-3" />

        {/* mt-auto pushes the price row to the bottom so cards in a row line up */}
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-sand-200 pt-4">
            <div>
              <p className="text-xs text-muted">Starting from</p>
              <p className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-forest-700">{formatINR(tour.price)}</span>
                {discount && tour.originalPrice && (
                  <span className="text-sm text-muted line-through">{formatINR(tour.originalPrice)}</span>
                )}
              </p>
              <p className="text-xs text-muted">per person</p>
            </div>
            {/* pointer-events-none: this label is animated (transform), which would place it
                ABOVE the stretched link and swallow clicks. Let clicks pass through. */}
            <span className="pointer-events-none flex items-center gap-1 text-sm font-semibold text-forest-700 transition-transform group-hover:translate-x-0.5">
              Details
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
