import { cn } from '../../utils/cn'

// Shared button styles, used by both <Button> and <ButtonLink>
// so a "button" looks identical whether it performs an action or navigates.

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap ' +
  'transition-all duration-200 active:scale-[0.98] ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600 ' +
  'disabled:pointer-events-none disabled:opacity-50'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-forest-600 text-white shadow-sm hover:bg-forest-700',
  secondary: 'bg-sand-100 text-ink hover:bg-sand-200',
  outline: 'border border-forest-600 text-forest-700 hover:bg-forest-50',
  ghost: 'text-ink hover:bg-sand-100',
  // For use on top of photos / dark backgrounds.
  light: 'border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className)
}
