import { useEffect, useState } from 'react'
import { bookingsApi } from '../api/admin'
import { getErrorMessage } from '../api/client'
import BookingsTable from '../components/bookings/BookingsTable'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import { ErrorBlock, LoadingBlock } from '../components/ui/LoadState'
import PageHeader from '../components/ui/PageHeader'
import SearchInput from '../components/ui/SearchInput'
import { useApi } from '../hooks/useApi'
import type { Booking, BookingStatus, PaymentStatus } from '../types'
import { cn } from '../utils/cn'

const statusTabs: Array<BookingStatus | 'All'> = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled']

export default function BookingsPage() {
  const [query, setQuery] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [status, setStatus] = useState<BookingStatus | 'All'>('All')
  const [updatingId, setUpdatingId] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  // Wait until typing pauses before searching, instead of one request per key.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), 300)
    return () => clearTimeout(timer)
  }, [query])

  const { data, error, isLoading, reload, setData } = useApi(
    () => bookingsApi.list({ q: debouncedQuery, status }),
    [debouncedQuery, status],
  )

  const handleUpdate = async (booking: Booking, change: { status?: BookingStatus; paymentStatus?: PaymentStatus }) => {
    setUpdatingId(booking.id)
    setActionError(null)
    try {
      const updated = await bookingsApi.update(booking.id, change)
      setData((current) =>
        current && { ...current, bookings: current.bookings.map((b) => (b.id === updated.id ? updated : b)) },
      )
      if (change.status) reload() // refresh the tab counts
    } catch (err) {
      setActionError(`${booking.reference}: ${getErrorMessage(err)}`)
    } finally {
      setUpdatingId(null)
    }
  }

  const bookings = data?.bookings ?? []

  return (
    <>
      <title>Bookings | Your Trip Admin</title>
      <PageHeader
        title="Bookings"
        description="Every booking request from the website, newest first. Change payment or status in the table."
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1">
            {statusTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatus(tab)}
                aria-pressed={status === tab}
                className={cn(
                  'rounded-full px-3 py-1.5 text-sm font-medium transition-colors',
                  status === tab ? 'bg-brand-600 text-white' : 'text-muted hover:bg-slate-100 hover:text-ink',
                )}
              >
                {tab}
                <span className={cn('ml-1.5 text-xs', status === tab ? 'text-white/80' : 'text-muted/80')}>
                  {data?.counts[tab] ?? 0}
                </span>
              </button>
            ))}
          </div>
          <SearchInput
            value={query}
            onChange={setQuery}
            label="Search bookings"
            placeholder="Search bookings, customers, tours"
            className="lg:w-80"
          />
        </div>

        {actionError && (
          <p role="alert" className="border-b border-slate-100 bg-red-50 px-5 py-3 text-sm font-medium text-red-700">
            {actionError}
          </p>
        )}

        {!data && isLoading ? (
          <LoadingBlock />
        ) : error && !data ? (
          <ErrorBlock message={error} onRetry={reload} />
        ) : bookings.length > 0 ? (
          <BookingsTable bookings={bookings} onUpdate={handleUpdate} updatingId={updatingId} />
        ) : (
          <EmptyState title="No bookings found" description="Try a different search or status." />
        )}

        <p className="border-t border-slate-100 px-5 py-3 text-xs text-muted">
          Showing {bookings.length} of {data?.counts.All ?? 0} bookings
        </p>
      </Card>
    </>
  )
}
