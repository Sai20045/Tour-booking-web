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
  large?: boolean // bigger title, for the main tile of a bento grid
  className?: string
}

export default function DestinationCard({
  destination,
  tourCount,
  showDescription = false,
  large = false,
  className,
}: DestinationCardProps) {
  const toursLink = `/tours?destination=${encodeURIComponent(destination.name)}`

  return (
    <article
      className={cn(
        'group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl bg-slate-950 shadow-soft transition-all duration-500 hover:shadow-lifted',
        className,
      )}
    >
      <img
        src={destination.imageUrl}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent"
      />

      <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
        {destination.region}
      </span>
      <span
        aria-hidden="true"
        className="absolute top-4 right-4 flex size-10 translate-y-1 items-center justify-center rounded-full bg-white text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:bg-brand-600 group-hover:text-white group-hover:opacity-100"
      >
        <ArrowUpRight className="size-4" />
      </span>

      <div className={cn('p-5', large && 'sm:p-7')}>
        <p className="flex items-center gap-1 text-sm font-medium text-slate-200">
          <MapPin className="size-3.5" aria-hidden="true" />
          {destination.state}
        </p>
        <h3 className={cn('mt-1 font-extrabold text-white', large ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl')}>
          <Link
            to={toursLink}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-3xl after:focus-visible:outline-2 after:focus-visible:-outline-offset-4 after:focus-visible:outline-white"
          >
            {destination.name}
          </Link>
        </h3>
        {showDescription && (
          <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-slate-200/90">{destination.description}</p>
        )}
        <p className="mt-3 inline-flex rounded-full bg-brand-600/90 px-2.5 py-0.5 text-xs font-bold text-white">
          {tourCount} {tourCount === 1 ? 'tour' : 'tours'}
        </p>
      </div>
    </article>
  )
}
