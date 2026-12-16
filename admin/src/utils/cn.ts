// Joins CSS class names, skipping falsy values.
// Example: cn('px-4', isActive && 'text-green-700') -> "px-4 text-green-700"
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
