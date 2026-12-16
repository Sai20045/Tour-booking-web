import type { BookingStatus, PaymentStatus, TourStatus } from '../../types'
import { cn } from '../../utils/cn'

// Coloured pill for booking, payment and tour statuses (HR portal colours:
// green = done/live, amber = waiting, rose = stopped, sky = finished, slate = inactive).

type Status = BookingStatus | PaymentStatus | TourStatus

const toneByStatus: Record<Status, string> = {
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Paid: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Published: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Completed: 'bg-sky-50 text-sky-700 border-sky-200',
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Unpaid: 'bg-amber-50 text-amber-700 border-amber-200',
  Draft: 'bg-amber-50 text-amber-700 border-amber-200',
  Cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
  Refunded: 'bg-slate-50 text-slate-700 border-slate-200',
  Archived: 'bg-slate-50 text-slate-700 border-slate-200',
}

// A status the admin can change in place: a dropdown dressed like the badge.
interface StatusSelectProps<S extends Status> {
  value: S
  options: readonly S[]
  onChange: (value: S) => void
  label: string // for screen readers, e.g. "Status for YT-24060"
  disabled?: boolean
}

export function StatusSelect<S extends Status>({ value, options, onChange, label, disabled }: StatusSelectProps<S>) {
  return (
    <select
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={(event) => onChange(event.target.value as S)}
      className={cn(
        'cursor-pointer rounded-full border py-0.5 pr-7 pl-2.5 text-xs font-semibold focus:ring-2 focus:ring-brand-100 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
        toneByStatus[value],
      )}
    >
      {options.map((option) => (
        <option key={option} value={option} className="bg-white text-ink">
          {option}
        </option>
      ))}
    </select>
  )
}

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap',
        toneByStatus[status],
      )}
    >
      {status}
    </span>
  )
}
