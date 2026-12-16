import type { LucideIcon } from 'lucide-react'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { cn } from '../../utils/cn'

// One headline number on the dashboard, e.g. "Revenue this month".
// Layout follows the HR portal's stat tiles: label + big number on the left,
// tinted icon square on the right.

type Tone = 'orange' | 'emerald' | 'sky' | 'amber'

const toneClasses: Record<Tone, string> = {
  orange: 'bg-brand-50 border-brand-200 text-brand-600',
  emerald: 'bg-emerald-50 border-emerald-200 text-emerald-600',
  sky: 'bg-sky-50 border-sky-200 text-sky-600',
  amber: 'bg-amber-50 border-amber-200 text-amber-600',
}

interface StatCardProps {
  label: string
  value: string
  icon: LucideIcon
  tone?: Tone
  change?: number | null // percent vs. last month; positive = up; null = no data last month
  hint?: string // small text under the value
}

export default function StatCard({ label, value, icon: Icon, tone = 'orange', change, hint }: StatCardProps) {
  const hasChange = change !== undefined && change !== null
  const isUp = hasChange && change >= 0
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold text-muted">{label}</p>
          <p className="text-2xl font-black text-ink">{value}</p>
        </div>
        <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-2xl border', toneClasses[tone])}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      {(hasChange || hint) && (
        <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-medium">
          {hasChange && (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 font-bold',
                isUp ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-rose-200 bg-rose-50 text-rose-700',
              )}
            >
              {isUp ? (
                <TrendingUp className="size-3" aria-hidden="true" />
              ) : (
                <TrendingDown className="size-3" aria-hidden="true" />
              )}
              {isUp ? '+' : ''}
              {change}%
            </span>
          )}
          {hint && <span className="text-muted">{hint}</span>}
        </div>
      )}
    </div>
  )
}
