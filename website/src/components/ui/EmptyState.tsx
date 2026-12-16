import type { ReactNode } from 'react'

// Friendly message shown when a list has no results (e.g. filters too strict).

interface EmptyStateProps {
  icon: ReactNode
  title: string
  message: string
  action?: ReactNode
}

export default function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-white text-brand-600 shadow-soft [&_svg]:size-6">
        {icon}
      </span>
      <h2 className="mt-5 text-2xl font-bold">{title}</h2>
      <p className="mt-2 max-w-sm text-muted">{message}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
