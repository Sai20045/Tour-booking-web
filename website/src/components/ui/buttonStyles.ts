import { cn } from '../../utils/cn'

// Shared button styles, used by both <Button> and <ButtonLink>
// so a "button" looks identical whether it performs an action or navigates.

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'light' | 'dark'
export type ButtonSize = 'sm' | 'md' | 'lg'

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap ' +
  'transition-all duration-200 active:scale-[0.98] cursor-pointer ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ' +
  'disabled:pointer-events-none disabled:opacity-50'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-brand-600 text-white shadow-glow hover:-translate-y-0.5 hover:bg-brand-700',
  secondary: 'bg-brand-50 text-brand-800 hover:bg-brand-100',
  outline: 'border border-slate-200 bg-white text-ink hover:border-brand-300 hover:text-brand-700',
  ghost: 'text-ink hover:bg-slate-100',
  // For use on top of photos / dark backgrounds.
  light: 'border border-white/30 bg-white/10 text-white backdrop-blur-md hover:bg-white/20',
  dark: 'bg-slate-950 text-white hover:-translate-y-0.5 hover:bg-slate-800',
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
