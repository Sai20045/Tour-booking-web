import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { destinationsApi } from '../api/admin'
import { ApiError, getErrorMessage } from '../api/client'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import { ErrorBlock, LoadingBlock } from '../components/ui/LoadState'
import PageHeader from '../components/ui/PageHeader'
import SearchInput from '../components/ui/SearchInput'
import { useApi } from '../hooks/useApi'
import { regions, type Destination, type DestinationInput, type Region } from '../types'
import { cn } from '../utils/cn'


const emptyDestination: DestinationInput = {
  slug: '',
  name: '',
  state: '',
  country: 'India',
  region: 'North India',
  description: '',
  imageUrl: '',
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

export default function DestinationsPage() {
  const { data, error, isLoading, reload, setData } = useApi(destinationsApi.list)
  const [query, setQuery] = useState('')
  // null = form closed; 'new' = adding; otherwise the destination being edited
  const [editing, setEditing] = useState<Destination | 'new' | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (data ?? []).filter((d) => !q || [d.name, d.state, d.region].some((v) => v.toLowerCase().includes(q)))
  }, [data, query])

  const remove = async (destination: Destination) => {
    if (!window.confirm(`Delete "${destination.name}"? This cannot be undone.`)) return
    setActionError(null)
    try {
      await destinationsApi.remove(destination.id)
      setData((current) => current && current.filter((d) => d.id !== destination.id))
    } catch (err) {
      setActionError(getErrorMessage(err))
    }
  }

  const handleSaved = (saved: Destination) => {
    setData((current) => {
      if (!current) return current
      const exists = current.some((d) => d.id === saved.id)
      const list = exists
        ? current.map((d) => (d.id === saved.id ? { ...saved, tourCount: d.tourCount } : d))
        : [...current, { ...saved, tourCount: 0 }]
      return list.sort((a, b) => a.name.localeCompare(b.name))
    })
    setEditing(null)
  }

  return (
    <>
      <title>Destinations | Your Trip Admin</title>
      <PageHeader
        title="Destinations"
        description="Places tours are grouped under on the website."
        actions={
          <Button onClick={() => setEditing('new')}>
            <Plus className="size-4" aria-hidden="true" />
            Add destination
          </Button>
        }
      />

      {editing && (
        <DestinationForm
          key={editing === 'new' ? 'new' : editing.id}
          destination={editing === 'new' ? null : editing}
          onCancel={() => setEditing(null)}
          onSaved={handleSaved}
        />
      )}

      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchInput
            value={query}
            onChange={setQuery}
            label="Search destinations"
            placeholder="Search name, state or region"
            className="sm:max-w-sm"
          />
        </div>

        {actionError && (
          <p role="alert" className="border-b border-slate-100 bg-red-50 px-5 py-3 text-sm font-medium text-red-700">
            {actionError}
          </p>
        )}

        {!data ? (
          isLoading ? <LoadingBlock /> : <ErrorBlock message={error ?? ''} onRetry={reload} />
        ) : visible.length === 0 ? (
          <EmptyState title="No destinations found" />
        ) : (
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Destination</th>
                  <th scope="col">Region</th>
                  <th scope="col" className="text-right">Tours</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((destination) => (
                  <tr key={destination.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <img
                          src={destination.imageUrl}
                          alt=""
                          className="size-11 shrink-0 rounded-lg bg-slate-100 object-cover"
                          loading="lazy"
                        />
                        <div>
                          <p className="font-bold text-ink">{destination.name}</p>
                          <p className="text-[11px] font-medium text-muted">{destination.state}</p>
                        </div>
                      </div>
                    </td>
                    <td>{destination.region}</td>
                    <td className="text-right">{destination.tourCount}</td>
                    <td className="text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setEditing(destination)}
                        className="inline-flex rounded-lg p-1.5 text-muted hover:bg-slate-100 hover:text-ink"
                        aria-label={`Edit ${destination.name}`}
                      >
                        <Pencil className="size-4" aria-hidden="true" />
                      </button>
                      {destination.tourCount === 0 && (
                        <button
                          type="button"
                          onClick={() => remove(destination)}
                          className="inline-flex rounded-lg p-1.5 text-muted hover:bg-red-50 hover:text-red-600"
                          aria-label={`Delete ${destination.name}`}
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="border-t border-slate-100 px-5 py-3.5 text-xs font-medium text-muted">
          Showing {visible.length} of {data?.length ?? 0} destinations · Destinations with tours can't be deleted.
        </p>
      </Card>
    </>
  )
}

interface DestinationFormProps {
  destination: Destination | null
  onCancel: () => void
  onSaved: (destination: Destination) => void
}

function DestinationForm({ destination, onCancel, onSaved }: DestinationFormProps) {
  const uid = useId()
  const [form, setForm] = useState<DestinationInput>(() =>
    destination
      ? {
          slug: destination.slug,
          name: destination.name,
          state: destination.state,
          country: destination.country,
          region: destination.region,
          description: destination.description,
          imageUrl: destination.imageUrl,
        }
      : emptyDestination,
  )
  const [slugTouched, setSlugTouched] = useState(Boolean(destination))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const set = (key: keyof DestinationInput, value: string) =>
    setForm((current) => {
      const next = { ...current, [key]: value }
      if (key === 'name' && !slugTouched) next.slug = slugify(value)
      return next
    })

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)
    setErrors({})
    setFormError(null)
    try {
      const saved = destination
        ? await destinationsApi.update(destination.id, form)
        : await destinationsApi.create(form)
      onSaved({ ...saved, tourCount: destination?.tourCount ?? 0 })
    } catch (err) {
      setFormError(getErrorMessage(err))
      if (err instanceof ApiError) setErrors(err.fieldErrors)
    } finally {
      setIsSaving(false)
    }
  }

  const input = (key: keyof DestinationInput, label: string, className?: string) => (
    <div className={className}>
      <label htmlFor={`${uid}-${key}`} className="field-label mb-1.5">
        {label}
      </label>
      <input
        id={`${uid}-${key}`}
        value={form[key]}
        onChange={(event) => {
          if (key === 'slug') setSlugTouched(true)
          set(key, event.target.value)
        }}
        className={cn('field-input', errors[key] && 'border-red-400')}
      />
      {errors[key] && <p className="mt-1 text-xs text-red-600">{errors[key]}</p>}
    </div>
  )

  return (
    <Card
      className="mb-6"
      title={destination ? `Edit ${destination.name}` : 'Add destination'}
      action={
        <button type="button" onClick={onCancel} className="rounded-lg p-1.5 text-muted hover:bg-slate-100" aria-label="Close form">
          <X className="size-4" aria-hidden="true" />
        </button>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="grid gap-4 p-5 sm:grid-cols-2">
        {formError && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700 sm:col-span-2">
            {formError}
          </p>
        )}
        {input('name', 'Name')}
        {input('slug', 'Web address (slug)')}
        {input('state', 'State / union territory')}
        <div>
          <label htmlFor={`${uid}-region`} className="field-label mb-1.5">
            Region
          </label>
          <select
            id={`${uid}-region`}
            value={form.region}
            onChange={(event) => set('region', event.target.value as Region)}
            className="field-input"
          >
            {regions.map((region) => (
              <option key={region}>{region}</option>
            ))}
          </select>
        </div>
        {input('imageUrl', 'Photo URL', 'sm:col-span-2')}
        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-description`} className="field-label mb-1.5">
            Description
          </label>
          <textarea
            id={`${uid}-description`}
            rows={3}
            value={form.description}
            onChange={(event) => set('description', event.target.value)}
            className={cn('field-input', errors.description && 'border-red-400')}
          />
          {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
        </div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving…' : destination ? 'Save changes' : 'Add destination'}
          </Button>
        </div>
      </form>
    </Card>
  )
}
