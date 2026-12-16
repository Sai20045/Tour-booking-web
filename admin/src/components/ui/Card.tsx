import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

// White panel used for every dashboard section, table and chart.

interface CardProps {
  title?: string
  description?: string
  action?: ReactNode // e.g. a "View all" link shown at the top right
  className?: string
  children: ReactNode
}

export default function Card({ title, description, action, className, children }: CardProps) {
  return (
    <section className={cn('min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs', className)}>
      {(title || action) && (
        <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4">
          <div>
            {title && <h2 className="text-sm font-extrabold text-ink">{title}</h2>}
            {description && <p className="mt-0.5 text-xs font-medium text-muted">{description}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
