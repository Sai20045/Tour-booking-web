import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { MonthlyRevenue } from '../../types'
import { formatINR, formatINRCompact } from '../../utils/format'
import Card from '../ui/Card'

// Monthly revenue for the last 12 months (cancelled bookings excluded).

// Brand colours from index.css (Recharts needs real values, not Tailwind classes).
const BRAND = '#ea580c'
const GRID = '#e2e8f0'
const MUTED = '#334155'

interface TooltipPayload {
  active?: boolean
  label?: string
  payload?: Array<{ payload: MonthlyRevenue }>
}

function RevenueTooltip({ active, label, payload }: TooltipPayload) {
  if (!active || !payload?.length) return null
  const { revenue, bookings, year } = payload[0].payload
  return (
    <div className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm shadow-xl">
      <p className="text-xs font-bold text-ink">{label} {year}</p>
      <p className="font-bold text-brand-600">{formatINR(revenue)}</p>
      <p className="text-xs text-muted">{bookings} bookings</p>
    </div>
  )
}

export default function RevenueChart({ data }: { data: MonthlyRevenue[] }) {
  const total = data.reduce((sum, month) => sum + month.revenue, 0)
  const current = data[data.length - 1]

  return (
    <Card title="Revenue" description={`${formatINRCompact(total)} in the last 12 months · ${current?.month ?? 'This month'} is month to date`}>
      <div className="h-72 px-2 pt-4 pb-2" role="img" aria-label="Monthly revenue chart for the last 12 months">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 16, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={BRAND} stopOpacity={0.25} />
                <stop offset="100%" stopColor={BRAND} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: MUTED, fontSize: 11, fontWeight: 600 }} />
            <YAxis
              tickFormatter={formatINRCompact}
              tickLine={false}
              axisLine={false}
              width={64}
              tick={{ fill: MUTED, fontSize: 11, fontWeight: 600 }}
            />
            <Tooltip content={<RevenueTooltip />} cursor={{ stroke: GRID }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke={BRAND}
              strokeWidth={2.5}
              fill="url(#revenueFill)"
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
