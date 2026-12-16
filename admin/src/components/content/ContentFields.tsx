import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { cn } from '../../utils/cn'
import Button from '../ui/Button'

// Small form building blocks for the Site content editor.
// `errors` are the backend's field messages, keyed by path, e.g. "stats.0.value".

export type FieldErrors = Record<string, string>

interface TextFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  multiline?: boolean
  rows?: number
  className?: string
  type?: 'text' | 'url' | 'email' | 'tel'
}

export function TextField({ label, value, onChange, error, hint, multiline, rows = 3, className, type = 'text' }: TextFieldProps) {
  const id = useId()
  const inputClass = cn('field-input', error && 'border-red-400')
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label mb-1.5">
        {label}
      </label>
      {multiline ? (
        <textarea id={id} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      ) : (
        <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      )}
      {error ? (
        <p role="alert" className="mt-1 text-xs text-red-600">{error}</p>
      ) : (
        hint && <p className="mt-1 text-xs text-muted">{hint}</p>
      )}
    </div>
  )
}

// Preview of an image URL, so admins can see the photo they pasted.
export function ImagePreview({ url }: { url: string }) {
  if (!/^https?:\/\//.test(url)) return null
  return <img src={url} alt="" className="mt-2 h-28 w-full max-w-sm rounded-lg bg-slate-100 object-cover" loading="lazy" />
}

interface ListEditorProps<T> {
  title: string
  description?: string
  items: T[]
  onChange: (items: T[]) => void
  newItem: () => T
  max: number
  addLabel: string
  error?: string // error for the list itself (e.g. "too many")
  renderItem: (item: T, update: (change: Partial<T>) => void, index: number) => ReactNode
}

// A list the admin can add to, remove from and reorder (stats, team, timeline...).
export function ListEditor<T>({ title, description, items, onChange, newItem, max, addLabel, error, renderItem }: ListEditorProps<T>) {
  const move = (from: number, to: number) => {
    const next = [...items]
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    onChange(next)
  }

  return (
    <fieldset className="rounded-xl border border-slate-200 p-4">
      <legend className="px-1 text-sm font-extrabold text-ink">{title}</legend>
      {description && <p className="-mt-1 mb-3 text-xs text-muted">{description}</p>}
      {error && <p role="alert" className="mb-3 text-xs text-red-600">{error}</p>}
      <ol className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex gap-3 rounded-lg bg-slate-50 p-3">
            <span className="mt-7 w-5 shrink-0 text-center text-xs font-semibold text-muted">{index + 1}</span>
            <div className="min-w-0 flex-1">
              {renderItem(item, (change) => onChange(items.map((it, i) => (i === index ? { ...it, ...change } : it))), index)}
            </div>
            <div className="mt-6 flex shrink-0 flex-col gap-1">
              <IconButton label={`Move item ${index + 1} up`} disabled={index === 0} onClick={() => move(index, index - 1)}>
                <ArrowUp className="size-3.5" />
              </IconButton>
              <IconButton label={`Move item ${index + 1} down`} disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>
                <ArrowDown className="size-3.5" />
              </IconButton>
              <IconButton label={`Remove item ${index + 1}`} danger onClick={() => onChange(items.filter((_, i) => i !== index))}>
                <Trash2 className="size-3.5" />
              </IconButton>
            </div>
          </li>
        ))}
      </ol>
      {items.length < max ? (
        <Button size="sm" variant="ghost" className="mt-3" onClick={() => onChange([...items, newItem()])}>
          <Plus className="size-4" aria-hidden="true" />
          {addLabel}
        </Button>
      ) : (
        <p className="mt-3 text-xs text-muted">Maximum of {max} reached.</p>
      )}
    </fieldset>
  )
}

function IconButton({ label, onClick, disabled, danger, children }: { label: string; onClick: () => void; disabled?: boolean; danger?: boolean; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'rounded-md p-1.5 text-muted disabled:opacity-30',
        danger ? 'hover:bg-red-50 hover:text-red-600' : 'hover:bg-white hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

// Edits a list of plain strings (paragraphs, bullet points).
export function StringListEditor(props: {
  title: string
  description?: string
  items: string[]
  onChange: (items: string[]) => void
  max: number
  addLabel: string
  multiline?: boolean
  itemLabel: string
  errors: FieldErrors
  errorPrefix: string
}) {
  const { items, onChange, errors, errorPrefix, itemLabel, multiline, ...rest } = props
  // Wrap strings in objects for ListEditor, then unwrap on change.
  return (
    <ListEditor
      {...rest}
      error={errors[errorPrefix]}
      items={items.map((text) => ({ text }))}
      onChange={(next) => onChange(next.map((item) => item.text))}
      newItem={() => ({ text: '' })}
      renderItem={(item, update, index) => (
        <TextField
          label={`${itemLabel} ${index + 1}`}
          value={item.text}
          onChange={(text) => update({ text })}
          multiline={multiline}
          rows={4}
          error={errors[`${errorPrefix}.${index}`]}
        />
      )}
    />
  )
}
