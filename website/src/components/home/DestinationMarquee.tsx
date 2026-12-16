import { Link } from 'react-router-dom'
import { useCatalog } from '../../hooks/useCatalog'

// Endless scrolling strip of destination names under the hero.
// The list is rendered twice and slid left by 50%, so the loop is seamless.
// Pauses on hover; reduced-motion users see a static, scrollable row.

export default function DestinationMarquee() {
  const names = useCatalog().destinations.map((destination) => destination.name)
  if (names.length === 0) return null

  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {names.map((name) => (
        <li key={name} className="flex items-center">
          <Link
            to={`/tours?destination=${encodeURIComponent(name)}`}
            tabIndex={hidden ? -1 : undefined}
            className="px-6 text-2xl font-extrabold tracking-tight whitespace-nowrap text-slate-300 transition-colors hover:text-brand-600 sm:text-3xl"
          >
            {name}
          </Link>
          <span className="size-2 rounded-full bg-brand-500" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )

  return (
    <section aria-label="Destinations we cover" className="border-b border-slate-100 bg-white py-8">
      <div className="group flex overflow-hidden mask-x-from-90% mask-x-to-100% motion-reduce:overflow-x-auto">
        <div className="flex motion-safe:animate-marquee group-hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  )
}
