import { Minus, Plus } from 'lucide-react'

// Reusable − value + control for small whole numbers (guests, rooms…).
// Used by the homepage search and the booking card.

interface StepperProps {
  value: number
  min: number
  max: number
  onChange: (value: number) => void
  labelledBy: string // id of the visible label element
  formatValue?: (value: number) => string
  decrementLabel?: string
  incrementLabel?: string
}

export default function Stepper({
  value,
  min,
  max,
  onChange,
  labelledBy,
  formatValue = String,
  decrementLabel = 'Decrease',
  incrementLabel = 'Increase',
}: StepperProps) {
  const buttonClass =
    'flex size-8 items-center justify-center rounded-full border border-sand-300 text-ink transition-colors hover:border-forest-600 hover:text-forest-700 disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <div role="group" aria-labelledby={labelledBy} className="flex items-center justify-between gap-3">
      <button
        type="button"
        aria-label={decrementLabel}
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={buttonClass}
      >
        <Minus className="size-4" />
      </button>
      <output aria-live="polite" className="text-base font-medium text-ink">
        {formatValue(value)}
      </output>
      <button
        type="button"
        aria-label={incrementLabel}
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={buttonClass}
      >
        <Plus className="size-4" />
      </button>
    </div>
  )
}
