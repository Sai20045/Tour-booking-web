import { Search } from 'lucide-react'
import { cn } from '../../utils/cn'

// Text box with a magnifier icon, used in table toolbars.

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  label: string // read by screen readers; the placeholder is not a label
  className?: string
}

export default function SearchInput({ value, onChange, placeholder, label, className }: SearchInputProps) {
  return (
    <div className={cn('relative', className)}>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
      <input
        type="search"
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="field-input pl-9"
      />
    </div>
  )
}
