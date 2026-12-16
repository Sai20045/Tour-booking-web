import { SearchX } from 'lucide-react'

// Shown inside a table when filters match nothing.

interface EmptyStateProps {
  title: string
  description?: string
}

export default function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-slate-100 text-muted">
        <SearchX className="size-5" aria-hidden="true" />
      </span>
      <p className="mt-4 text-base font-semibold text-slate-800">{title}</p>
      {description && <p className="mt-1 max-w-sm text-xs text-muted">{description}</p>}
    </div>
  )
}
