import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Destination } from '../../types'
import { cn } from '../../utils/cn'

// Photo card for a destination. Clicking anywhere opens the Tours page
// filtered to this destination.
//
// Accessibility pattern — "stretched link": only the title is a real <a>,
// and its ::after pseudo-element covers the whole card, so the entire card is
// clickable while screen readers hear one clean link instead of a wall of text.

interface DestinationCardProps {
  destination: Destination
  tourCount: number
  showDescription?: boolean
  className?: string
}

export default function DestinationCard({
  destination,
  tourCount,
  showDescription = false,
  className,
}: DestinationCardProps) {
  const toursLink = `/tours?destination=${encodeURIComponent(destination.name)}`

  return (
    <article
      className={cn(
        'group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl bg-forest-900 shadow-soft transition-shadow duration-300 hover:shadow-lifted',
        className,
      )}
    >
      <img
        src={destination.imageUrl}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-forest-900/90 via-forest-900/25 to-transparent"
      />

      <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-700 backdrop-blur-sm">
        {destination.region}
      </span>
      <span
        aria-hidden="true"
        className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
      >
        <ArrowUpRight className="size-4" />
      </span>

      <div className="p-5">
        <p className="flex items-center gap-1 text-sm text-sand-200">
          <MapPin className="size-3.5" aria-hidden="true" />
          {destination.state}
        </p>
        <h3 className="mt-1 text-2xl font-semibold text-white">
          <Link
            to={toursLink}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-2xl after:focus-visible:outline-2 after:focus-visible:-outline-offset-4 after:focus-visible:outline-white"
          >
            {destination.name}
          </Link>
        </h3>
        {showDescription && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-sand-100/85">{destination.description}</p>
        )}
        <p className="mt-3 text-sm font-medium text-forest-200">
          {tourCount} {tourCount === 1 ? 'tour' : 'tours'} available
        </p>
      </div>
    </article>
  )
}
