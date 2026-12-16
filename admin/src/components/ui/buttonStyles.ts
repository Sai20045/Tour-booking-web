import { cn } from '../../utils/cn'

// Shared button styles, used by both <Button> and <ButtonLink>
// so a "button" looks identical whether it performs an action or navigates.
// Matches the SaveYoo HR portal: bold labels, rounded-xl corners, orange primary.

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'light'
export type ButtonSize = 'sm' | 'md' | 'lg'

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-xl font-bold whitespace-nowrap select-none ' +
  'transition-all cursor-pointer ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'border border-transparent bg-brand-600 text-white shadow-md shadow-orange-500/15 hover:bg-brand-700 active:bg-brand-800',
  secondary: 'border border-transparent bg-brand-100 text-brand-800 hover:bg-brand-200',
  outline: 'border border-brand-200 bg-white text-slate-800 shadow-2xs hover:bg-brand-50 hover:text-brand-700',
  ghost: 'bg-transparent text-slate-700 hover:bg-brand-50 hover:text-brand-700',
  danger: 'border border-transparent bg-red-600 text-white shadow-sm hover:bg-red-700',
  // For use on top of photos / dark backgrounds.
  light: 'border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-5 text-base',
}

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], className)
}
