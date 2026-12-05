import { BedDouble, ChevronDown, UtensilsCrossed } from 'lucide-react'
import type { ItineraryDay } from '../../types'

// Day-by-day itinerary as an accordion.
// Uses the native HTML <details>/<summary> elements: keyboard and screen-reader
// support for free, and no React state needed. Tailwind's `group-open:`
// variant styles things when a <details> is open.

interface ItineraryListProps {
  days: ItineraryDay[]
}

export default function ItineraryList({ days }: ItineraryListProps) {
  return (
    <ol className="space-y-3">
      {days.map((day) => (
        <li key={day.day}>
          <details
            open={day.day === 1}
            className="group rounded-2xl border border-sand-200 bg-white transition-colors open:border-forest-200 open:bg-forest-50/40"
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
              <span className="flex size-11 shrink-0 flex-col items-center justify-center rounded-xl bg-forest-600 text-white">
                <span className="text-[10px] leading-none font-medium uppercase">Day</span>
                <span className="text-base leading-tight font-bold">{day.day}</span>
              </span>
              <span className="flex-1 font-semibold text-ink">{day.title}</span>
              <ChevronDown
                className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="px-4 pb-5 sm:px-5 sm:pl-[5.25rem]">
              <p className="leading-relaxed text-muted">{day.description}</p>
              {(day.meals || day.stay) && (
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink">
                  {day.meals && (
                    <span className="flex items-center gap-1.5">
                      <UtensilsCrossed className="size-4 text-forest-600" aria-hidden="true" />
                      {day.meals.join(', ')}
                    </span>
                  )}
                  {day.stay && (
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="size-4 text-forest-600" aria-hidden="true" />
                      Overnight: {day.stay}
                    </span>
                  )}
                </div>
              )}
            </div>
          </details>
        </li>
      ))}
    </ol>
  )
}
