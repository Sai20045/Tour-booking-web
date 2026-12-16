import { ArrowLeft, Plus, Trash2 } from 'lucide-react'
import { useEffect, useId, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { destinationsApi, toursApi } from '../api/admin'
import { ApiError, getErrorMessage } from '../api/client'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { ErrorBlock, LoadingBlock } from '../components/ui/LoadState'
import PageHeader from '../components/ui/PageHeader'
import { useApi } from '../hooks/useApi'
import {
  difficulties,
  tourCategories,
  tourStatuses,
  type AdminTourDetails,
  type Difficulty,
  type TourCategory,
  type TourInput,
  type TourStatus,
} from '../types'
import { cn } from '../utils/cn'

// /tours/new and /tours/:id/edit — one form for creating and editing a tour.
// Numbers are kept as text while typing and converted on save; the backend
// validates everything again and its messages appear under each field.

interface DayForm {
  key: number // stable React key while days are added/removed
  title: string
  description: string
  meals: string // comma-separated
  stay: string
}

interface FormState {
  title: string
  slug: string
  destinationId: string
  location: string
  category: TourCategory
  difficulty: Difficulty
  status: TourStatus
  isFeatured: boolean
  durationDays: string
  price: string
  originalPrice: string
  maxGroupSize: string
  rating: string
  reviewCount: string
  imageUrl: string
  overview: string
  startCity: string
  endCity: string
  bestTime: string
  highlights: string // one per line
  gallery: string
  inclusions: string
  exclusions: string
  itinerary: DayForm[]
}

let nextKey = 1
const emptyDay = (): DayForm => ({ key: nextKey++, title: '', description: '', meals: '', stay: '' })

const emptyForm: FormState = {
  title: '',
  slug: '',
  destinationId: '',
  location: '',
  category: 'Heritage',
  difficulty: 'Easy',
  status: 'Draft',
  isFeatured: false,
  durationDays: '',
  price: '',
  originalPrice: '',
  maxGroupSize: '12',
  rating: '0',
  reviewCount: '0',
  imageUrl: '',
  overview: '',
  startCity: '',
  endCity: '',
  bestTime: 'October to March',
  highlights: '',
  gallery: '',
  inclusions: '',
  exclusions: '',
  itinerary: [emptyDay()],
}

const toLines = (items: string[]) => items.join('\n')
const fromLines = (text: string) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

function toForm(tour: AdminTourDetails): FormState {
  return {
    title: tour.title,
    slug: tour.slug,
    destinationId: tour.destinationId,
    location: tour.location,
    category: tour.category,
    difficulty: tour.difficulty,
    status: tour.status,
    isFeatured: tour.isFeatured,
    durationDays: String(tour.durationDays),
    price: String(tour.price),
    originalPrice: tour.originalPrice ? String(tour.originalPrice) : '',
    maxGroupSize: String(tour.maxGroupSize),
    rating: String(tour.rating),
    reviewCount: String(tour.reviewCount),
    imageUrl: tour.imageUrl,
    overview: tour.details.overview,
    startCity: tour.details.startCity,
    endCity: tour.details.endCity,
    bestTime: tour.details.bestTime,
    highlights: toLines(tour.highlights),
    gallery: toLines(tour.details.gallery),
    inclusions: toLines(tour.details.inclusions),
    exclusions: toLines(tour.details.exclusions),
    itinerary: tour.details.itinerary.map((day) => ({
      key: nextKey++,
      title: day.title,
      description: day.description,
      meals: (day.meals ?? []).join(', '),
      stay: day.stay ?? '',
    })),
  }
}

// Empty text becomes NaN so the backend reports "expected number" on that field.
const toNumber = (text: string) => (text.trim() === '' ? Number.NaN : Number(text))

function toInput(form: FormState): TourInput {
  return {
    title: form.title,
    slug: form.slug,
    destinationId: form.destinationId,
    location: form.location,
    category: form.category,
    difficulty: form.difficulty,
    status: form.status,
    isFeatured: form.isFeatured,
    durationDays: toNumber(form.durationDays),
    price: toNumber(form.price),
    originalPrice: form.originalPrice.trim() ? Number(form.originalPrice) : null,
    maxGroupSize: toNumber(form.maxGroupSize),
    rating: toNumber(form.rating),
    reviewCount: toNumber(form.reviewCount),
    imageUrl: form.imageUrl.trim(),
    overview: form.overview,
    startCity: form.startCity,
    endCity: form.endCity,
    bestTime: form.bestTime,
    highlights: fromLines(form.highlights),
    gallery: fromLines(form.gallery),
    inclusions: fromLines(form.inclusions),
    exclusions: fromLines(form.exclusions),
    itinerary: form.itinerary.map((day, index) => {
      const meals = day.meals
        .split(',')
        .map((meal) => meal.trim())
        .filter(Boolean)
      return {
        day: index + 1,
        title: day.title,
        description: day.description,
        ...(meals.length ? { meals } : {}),
        ...(day.stay.trim() ? { stay: day.stay.trim() } : {}),
      }
    }),
  }
}

export default function TourFormPage() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const destinations = useApi(destinationsApi.list)
  const tour = useApi(() => (id ? toursApi.get(id) : Promise.resolve(null)), [id])

  const isLoading = destinations.isLoading || tour.isLoading
  const loadError = destinations.error ?? tour.error

  return (
    <>
      <title>{`${isEdit ? 'Edit tour' : 'Add tour'} | Your Trip Admin`}</title>
      <Link to="/tours" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        All tours
      </Link>
      <PageHeader
        title={isEdit ? 'Edit tour' : 'Add tour'}
        description={isEdit ? tour.data?.title : 'New tours start as Draft, so they stay hidden until you publish them.'}
      />

      {isLoading ? (
        <Card>
          <LoadingBlock />
        </Card>
      ) : loadError || !destinations.data ? (
        <Card>
          <ErrorBlock
            message={loadError ?? 'Could not load destinations'}
            onRetry={() => {
              destinations.reload()
              tour.reload()
            }}
          />
        </Card>
      ) : (
        <TourForm
          key={id ?? 'new'}
          tourId={id}
          initial={tour.data ? toForm(tour.data) : emptyForm}
          destinations={destinations.data.map((d) => ({ id: d.id, label: `${d.name}, ${d.state}` }))}
        />
      )}
    </>
  )
}

interface TourFormProps {
  tourId?: string
  initial: FormState
  destinations: { id: string; label: string }[]
}

function TourForm({ tourId, initial, destinations }: TourFormProps) {
  const navigate = useNavigate()
  const uid = useId()
  const [form, setForm] = useState<FormState>(initial)
  const [slugTouched, setSlugTouched] = useState(Boolean(tourId))
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  // Warn before closing the tab with unsaved changes.
  const isDirty = JSON.stringify(form) !== JSON.stringify(initial)
  useEffect(() => {
    if (!isDirty || isSaving) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty, isSaving])

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((current) => {
      const next = { ...current, [key]: value }
      // New tours: keep the slug in step with the title until it's edited by hand.
      if (key === 'title' && !slugTouched) next.slug = slugify(String(value))
      return next
    })

  const setDay = (index: number, change: Partial<DayForm>) =>
    setForm((current) => ({
      ...current,
      itinerary: current.itinerary.map((day, i) => (i === index ? { ...day, ...change } : day)),
    }))

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)
    setErrors({})
    setFormError(null)
    try {
      const input = toInput(form)
      if (tourId) await toursApi.update(tourId, input)
      else await toursApi.create(input)
      navigate('/tours')
    } catch (err) {
      setFormError(getErrorMessage(err))
      if (err instanceof ApiError) setErrors(err.fieldErrors)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      setIsSaving(false)
    }
  }

  const text = (key: keyof FormState, label: string, props: { hint?: string; type?: string; className?: string } = {}) => (
    <Field id={`${uid}-${key}`} label={label} error={errors[key]} hint={props.hint} className={props.className}>
      <input
        id={`${uid}-${key}`}
        type={props.type ?? 'text'}
        value={form[key] as string}
        onChange={(event) => {
          if (key === 'slug') setSlugTouched(true)
          set(key, event.target.value as never)
        }}
        className={cn('field-input', errors[key] && 'border-red-400')}
        {...(props.type === 'number' ? { min: 0, inputMode: 'numeric' as const } : {})}
      />
    </Field>
  )

  const lines = (key: 'highlights' | 'gallery' | 'inclusions' | 'exclusions', label: string, hint: string) => (
    <Field id={`${uid}-${key}`} label={label} error={firstError(errors, key)} hint={hint}>
      <textarea
        id={`${uid}-${key}`}
        rows={5}
        value={form[key]}
        onChange={(event) => set(key, event.target.value)}
        className={cn('field-input', firstError(errors, key) && 'border-red-400')}
      />
    </Field>
  )

  const select = <K extends 'category' | 'difficulty' | 'status' | 'destinationId'>(
    key: K,
    label: string,
    options: readonly { value: string; label: string }[],
  ) => (
    <Field id={`${uid}-${key}`} label={label} error={errors[key]}>
      <select
        id={`${uid}-${key}`}
        value={form[key]}
        onChange={(event) => set(key, event.target.value as FormState[K])}
        className={cn('field-input', errors[key] && 'border-red-400')}
      >
        {key === 'destinationId' && <option value="">Choose a destination</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  )

  const asOptions = (values: readonly string[]) => values.map((value) => ({ value, label: value }))

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {formError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {formError}
        </p>
      )}

      <Card title="Basics">
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {text('title', 'Title', { className: 'sm:col-span-2' })}
          {text('slug', 'Web address (slug)', { hint: `Shown as /tours/${form.slug || 'your-tour'} on the website` })}
          {select('destinationId', 'Destination', destinations.map((d) => ({ value: d.id, label: d.label })))}
          {text('location', 'Route / location', { hint: 'e.g. Kochi, Munnar & Alleppey, Kerala', className: 'sm:col-span-2' })}
          {select('category', 'Category', asOptions(tourCategories))}
          {select('difficulty', 'Difficulty', asOptions(difficulties))}
          {select('status', 'Status', asOptions(tourStatuses))}
          <label className="flex items-center gap-3 self-end pb-2 text-sm font-medium">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(event) => set('isFeatured', event.target.checked)}
              className="size-4 accent-brand-600"
            />
            Feature on the website homepage
          </label>
        </div>
      </Card>

      <Card title="Price & size">
        <div className="grid gap-4 p-5 sm:grid-cols-3">
          {text('price', 'Price per person (₹)', { type: 'number' })}
          {text('originalPrice', 'Original price (₹)', { type: 'number', hint: 'Optional. Shown struck through.' })}
          {text('durationDays', 'Duration (days)', { type: 'number' })}
          {text('maxGroupSize', 'Max guests per booking', { type: 'number' })}
          {text('rating', 'Rating (0–5)', { type: 'number' })}
          {text('reviewCount', 'Number of reviews', { type: 'number' })}
        </div>
      </Card>

      <Card title="Description & photos">
        <div className="grid gap-4 p-5 sm:grid-cols-3">
          <Field id={`${uid}-overview`} label="Overview" error={errors.overview} className="sm:col-span-3">
            <textarea
              id={`${uid}-overview`}
              rows={4}
              value={form.overview}
              onChange={(event) => set('overview', event.target.value)}
              className={cn('field-input', errors.overview && 'border-red-400')}
            />
          </Field>
          {text('startCity', 'Starts in')}
          {text('endCity', 'Ends in')}
          {text('bestTime', 'Best time to visit')}
          {text('imageUrl', 'Card photo URL', { type: 'url', hint: 'https://… (used on tour cards)', className: 'sm:col-span-3' })}
          <div className="sm:col-span-3">{lines('gallery', 'Gallery photo URLs', 'One https:// address per line. The first is the main photo.')}</div>
        </div>
      </Card>

      <Card title="Highlights & what's included">
        <div className="grid gap-4 p-5 sm:grid-cols-3">
          {lines('highlights', 'Highlights', 'One per line')}
          {lines('inclusions', 'Included', 'One per line')}
          {lines('exclusions', 'Not included', 'One per line')}
        </div>
      </Card>

      <Card
        title="Itinerary"
        description="Day numbers are set automatically from the order."
        action={
          <Button size="sm" variant="outline" onClick={() => setForm((f) => ({ ...f, itinerary: [...f.itinerary, emptyDay()] }))}>
            <Plus className="size-4" aria-hidden="true" />
            Add day
          </Button>
        }
      >
        {firstError(errors, 'itinerary') && !errors['itinerary.0.title'] && (
          <p className="px-5 pt-4 text-sm text-red-600">{firstError(errors, 'itinerary')}</p>
        )}
        <ol className="divide-y divide-slate-100">
          {form.itinerary.map((day, index) => (
            <li key={day.key} className="grid gap-3 p-5 sm:grid-cols-[3rem_1fr_auto]">
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-50 text-sm font-semibold text-brand-700">
                {index + 1}
              </span>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field id={`${uid}-day-${day.key}-title`} label="Title" error={errors[`itinerary.${index}.title`]} className="sm:col-span-2">
                  <input
                    id={`${uid}-day-${day.key}-title`}
                    value={day.title}
                    onChange={(event) => setDay(index, { title: event.target.value })}
                    className="field-input"
                  />
                </Field>
                <Field
                  id={`${uid}-day-${day.key}-description`}
                  label="What happens"
                  error={errors[`itinerary.${index}.description`]}
                  className="sm:col-span-2"
                >
                  <textarea
                    id={`${uid}-day-${day.key}-description`}
                    rows={2}
                    value={day.description}
                    onChange={(event) => setDay(index, { description: event.target.value })}
                    className="field-input"
                  />
                </Field>
                <Field id={`${uid}-day-${day.key}-meals`} label="Meals" hint="e.g. Breakfast, Dinner">
                  <input
                    id={`${uid}-day-${day.key}-meals`}
                    value={day.meals}
                    onChange={(event) => setDay(index, { meals: event.target.value })}
                    className="field-input"
                  />
                </Field>
                <Field id={`${uid}-day-${day.key}-stay`} label="Overnight stay" hint="Leave empty on the last day">
                  <input
                    id={`${uid}-day-${day.key}-stay`}
                    value={day.stay}
                    onChange={(event) => setDay(index, { stay: event.target.value })}
                    className="field-input"
                  />
                </Field>
              </div>
              <button
                type="button"
                onClick={() => setForm((f) => ({ ...f, itinerary: f.itinerary.filter((_, i) => i !== index) }))}
                className="h-fit rounded-lg p-2 text-muted hover:bg-red-50 hover:text-red-600"
                aria-label={`Remove day ${index + 1}`}
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </Card>

      <div className="sticky bottom-0 -mx-4 flex justify-end gap-3 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <Link to="/tours" className="inline-flex items-center rounded-full px-5 py-2.5 text-sm font-medium text-muted hover:bg-slate-100 hover:text-ink">
          Cancel
        </Link>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving…' : tourId ? 'Save changes' : 'Create tour'}
        </Button>
      </div>
    </form>
  )
}

// First error for a field or any of its items (e.g. "gallery.2")
function firstError(errors: Record<string, string>, key: string): string | undefined {
  if (errors[key]) return errors[key]
  const match = Object.keys(errors).find((field) => field.startsWith(`${key}.`))
  if (!match) return undefined
  const item = Number(match.split('.')[1])
  return Number.isInteger(item) ? `Line ${item + 1}: ${errors[match]}` : errors[match]
}

interface FieldProps {
  id: string
  label: string
  error?: string
  hint?: string
  className?: string
  children: ReactNode
}

function Field({ id, label, error, hint, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label mb-1.5">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1 text-xs text-muted">{hint}</p>
      )}
    </div>
  )
}
