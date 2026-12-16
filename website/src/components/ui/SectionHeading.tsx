import { cn } from '../../utils/cn'

// Consistent heading block for each page section:
// small orange "eyebrow" pill, large bold title, optional subtitle.

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark' // dark = for use on dark sections
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'dark'
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold tracking-wider uppercase',
            isDark ? 'border-white/15 bg-white/5 text-brand-300' : 'border-brand-200 bg-brand-50 text-brand-700',
          )}
        >
          <span className="size-1.5 rounded-full bg-brand-500" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={cn('text-3xl font-extrabold sm:text-4xl lg:text-5xl', isDark ? 'text-white' : 'text-ink')}>{title}</h2>
      {subtitle && (
        <p className={cn('mt-4 text-base leading-relaxed sm:text-lg', isDark ? 'text-slate-300' : 'text-muted')}>{subtitle}</p>
      )}
    </div>
  )
}
