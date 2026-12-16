import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { TopTour } from '../../types'
import { formatINR } from '../../utils/format'
import Card from '../ui/Card'

// The best-selling tour packages, by bookings (cancelled ones excluded).

export default function TopToursList({ tours: topTours }: { tours: TopTour[] }) {
  const maxCount = topTours[0]?.bookingsCount || 1

  return (
    <Card
      title="Top tours"
      description="By number of bookings"
      action={
        <Link to="/tours" className="text-xs font-bold text-brand-600 hover:underline">
          View all
        </Link>
      }
    >
      {topTours.length === 0 && <p className="px-5 py-8 text-center text-sm text-muted">No bookings yet.</p>}
      <ol className="divide-y divide-slate-100">
        {topTours.map((tour) => (
          <li key={tour.id} className="flex items-center gap-3 px-5 py-3">
            <img
              src={tour.imageUrl}
              alt=""
              className="size-11 shrink-0 rounded-lg bg-slate-100 object-cover"
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-ink">{tour.title}</p>
              <div className="mt-1 flex items-center gap-2">
                {/* Bar shows sales relative to the best seller */}
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-brand-500"
                    style={{ width: `${(tour.bookingsCount / maxCount) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right text-[11px] font-bold text-muted">{tour.bookingsCount}</span>
              </div>
            </div>
            <div className="hidden shrink-0 text-right sm:block">
              <p className="text-xs font-bold text-ink">{formatINR(tour.price)}</p>
              <p className="inline-flex items-center gap-1 text-[11px] font-medium text-muted">
                <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                {tour.rating}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  )
}
