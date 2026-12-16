import { Pencil, Plus, Star, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toursApi } from '../api/admin'
import { getErrorMessage } from '../api/client'
import { buttonClasses } from '../components/ui/buttonStyles'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import { ErrorBlock, LoadingBlock } from '../components/ui/LoadState'
import PageHeader from '../components/ui/PageHeader'
import SearchInput from '../components/ui/SearchInput'
import { useApi } from '../hooks/useApi'
import { StatusSelect } from '../components/ui/StatusBadge'
import { tourCategories, tourStatuses, type AdminTour, type TourCategory, type TourStatus } from '../types'
import { cn } from '../utils/cn'
import { formatINR } from '../utils/format'

export default function ToursPage() {
  const { data: tours, error, isLoading, reload, setData } = useApi(toursApi.list)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<TourCategory | ''>('')
  const [status, setStatus] = useState<TourStatus | ''>('')
  const [savingId, setSavingId] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (tours ?? []).filter(
      (tour) =>
        (!category || tour.category === category) &&
        (!status || tour.status === status) &&
        (!q || tour.title.toLowerCase().includes(q) || tour.destinationName.toLowerCase().includes(q)),
    )
  }, [tours, query, category, status])

  const quickUpdate = async (tour: AdminTour, change: { status?: TourStatus; isFeatured?: boolean }) => {
    setSavingId(tour.id)
    setActionError(null)
    try {
      await toursApi.quickUpdate(tour.id, change)
      setData((current) => current && current.map((t) => (t.id === tour.id ? { ...t, ...change } : t)))
    } catch (err) {
      setActionError(`${tour.title}: ${getErrorMessage(err)}`)
    } finally {
      setSavingId(null)
    }
  }

  const remove = async (tour: AdminTour) => {
    if (!window.confirm(`Delete "${tour.title}"? This cannot be undone.`)) return
    setSavingId(tour.id)
    setActionError(null)
    try {
      await toursApi.remove(tour.id)
      setData((current) => current && current.filter((t) => t.id !== tour.id))
    } catch (err) {
      setActionError(getErrorMessage(err))
    } finally {
      setSavingId(null)
    }
  }

  return (
    <>
      <title>Tours | Your Trip Admin</title>
      <PageHeader
        title="Tours"
        description="Only Published tours appear on the website. Featured tours show on its homepage."
        actions={
          <Link to="/tours/new" className={buttonClasses('primary', 'md')}>
            <Plus className="size-4" aria-hidden="true" />
            Add tour
          </Link>
        }
      />

      <Card>
        <div className="grid gap-3 border-b border-slate-100 p-4 sm:grid-cols-[1fr_auto_auto]">
          <SearchInput value={query} onChange={setQuery} label="Search tours" placeholder="Search tour or destination" />
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(event) => setCategory(event.target.value as TourCategory | '')}
            className="field-input sm:w-44"
          >
            <option value="">All categories</option>
            {tourCategories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(event) => setStatus(event.target.value as TourStatus | '')}
            className="field-input sm:w-40"
          >
            <option value="">All statuses</option>
            {tourStatuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        {actionError && (
          <p role="alert" className="border-b border-slate-100 bg-red-50 px-5 py-3 text-sm font-medium text-red-700">
            {actionError}
          </p>
        )}

        {!tours ? (
          isLoading ? <LoadingBlock /> : <ErrorBlock message={error ?? ''} onRetry={reload} />
        ) : visible.length === 0 ? (
          <EmptyState title="No tours found" description="Try a different search or filter." />
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Tour</th>
                  <th scope="col">Category</th>
                  <th scope="col" className="text-right">Days</th>
                  <th scope="col" className="text-right">Price / person</th>
                  <th scope="col" className="text-right">Bookings</th>
                  <th scope="col">Featured</th>
                  <th scope="col">Status</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((tour) => {
                  const isSaving = savingId === tour.id
                  return (
                    <tr key={tour.id} className={cn(isSaving && 'opacity-60')}>
                      <td>
                        <div className="flex items-center gap-3">
                          <img
                            src={tour.imageUrl}
                            alt=""
                            className="size-11 shrink-0 rounded-lg bg-slate-100 object-cover"
                            loading="lazy"
                          />
                          <div className="min-w-0">
                            <Link
                              to={`/tours/${tour.id}/edit`}
                              className="block max-w-64 truncate font-bold text-ink hover:text-brand-700 hover:underline"
                              title={tour.title}
                            >
                              {tour.title}
                            </Link>
                            <p className="flex items-center gap-1 text-[11px] font-medium text-muted">
                              {tour.destinationName} ·
                              <Star className="size-3 fill-amber-400 text-amber-400" aria-hidden="true" />
                              {tour.rating}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td>{tour.category}</td>
                      <td className="text-right">{tour.durationDays}</td>
                      <td className="text-right font-bold whitespace-nowrap">{formatINR(tour.price)}</td>
                      <td className="text-right">{tour.bookingsCount}</td>
                      <td>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={tour.isFeatured}
                          aria-label={`Feature ${tour.title} on the homepage`}
                          disabled={isSaving}
                          onClick={() => quickUpdate(tour, { isFeatured: !tour.isFeatured })}
                          className={cn(
                            'relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors disabled:opacity-50',
                            tour.isFeatured ? 'bg-brand-600' : 'bg-slate-300',
                          )}
                        >
                          <span
                            className={cn(
                              'absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform',
                              tour.isFeatured ? 'translate-x-4.5' : 'translate-x-0.5',
                            )}
                          />
                        </button>
                      </td>
                      <td>
                        <StatusSelect
                          label={`Status of ${tour.title}`}
                          value={tour.status}
                          options={tourStatuses}
                          disabled={isSaving}
                          onChange={(status) => quickUpdate(tour, { status })}
                        />
                      </td>
                      <td className="whitespace-nowrap">
                        <Link
                          to={`/tours/${tour.id}/edit`}
                          className="inline-flex rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-ink"
                          aria-label={`Edit ${tour.title}`}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                        </Link>
                        {tour.bookingsCount === 0 && (
                          <button
                            type="button"
                            onClick={() => remove(tour)}
                            disabled={isSaving}
                            className="inline-flex rounded-lg p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                            aria-label={`Delete ${tour.title}`}
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="border-t border-slate-100 px-5 py-3.5 text-xs font-medium text-muted">
          Showing {visible.length} of {tours?.length ?? 0} tours · Tours with bookings can be archived, not deleted.
        </p>
      </Card>
    </>
  )
}
