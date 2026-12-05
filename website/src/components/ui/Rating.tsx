import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

// Compact rating display: ★ 4.8 (214 reviews)

interface RatingProps {
  value: number
  reviewCount?: number
  className?: string
}

export default function Rating({ value, reviewCount, className }: RatingProps) {
  return (
    <p className={cn('flex items-center gap-1 text-sm', className)}>
      <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
      <span className="font-semibold text-ink">{value.toFixed(1)}</span>
      <span className="sr-only">out of 5</span>
      {reviewCount !== undefined && (
        <span className="text-muted">({reviewCount.toLocaleString('en-IN')} reviews)</span>
      )}
    </p>
  )
}
