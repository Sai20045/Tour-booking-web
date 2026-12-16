import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { BookingStatus } from '../../types'
import Card from '../ui/Card'

// Donut chart: how many bookings are in each status.

const statuses: BookingStatus[] = ['Confirmed', 'Pending', 'Completed', 'Cancelled']

// Same hues as <StatusBadge>, as real colour values for Recharts.
const colorByStatus: Record<BookingStatus, string> = {
  Confirmed: '#059669',
  Pending: '#d97706',
  Completed: '#0284c7',
  Cancelled: '#e11d48',
}

export default function BookingStatusChart({ counts }: { counts: Record<BookingStatus, number> }) {
  const data = statuses.map((status) => ({ status, count: counts[status] ?? 0 }))
  const total = data.reduce((sum, entry) => sum + entry.count, 0)

  return (
    <Card title="Booking status" description="All bookings">
      <div className="flex flex-col items-center gap-4 p-5">
        <div className="relative size-44" role="img" aria-label="Bookings by status chart">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="count"
                nameKey="status"
                innerRadius="64%"
                outerRadius="100%"
                paddingAngle={2}
                stroke="none"
                isAnimationActive={false}
              >
                {data.map((entry) => (
                  <Cell key={entry.status} fill={colorByStatus[entry.status]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} bookings`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black text-ink">{total}</span>
            <span className="text-[11px] font-bold text-muted">bookings</span>
          </div>
        </div>

        {/* Legend doubles as the accessible text version of the chart. */}
        <ul className="grid w-full grid-cols-2 gap-2 text-xs">
          {data.map((entry) => (
            <li key={entry.status} className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: colorByStatus[entry.status] }}
                aria-hidden="true"
              />
              <span className="font-semibold text-muted">{entry.status}</span>
              <span className="ml-auto font-black text-ink">{entry.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}
