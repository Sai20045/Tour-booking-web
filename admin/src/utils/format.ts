// Formatting helpers for the Indian market.
// Intl is built into every browser — no library needed.

// "en-IN" uses Indian digit grouping: 124999 -> "₹1,24,999"
const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function formatINR(amount: number): string {
  return inrFormatter.format(amount)
}

// "2027-03-14" -> "14 Mar 2027"
const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function formatDate(value: string | Date): string {
  const date = typeof value === 'string' ? parseDateInput(value) : value
  // Intl throws on an invalid date, so fall back to the raw value.
  return Number.isNaN(date.getTime()) ? String(value) : dateFormatter.format(date)
}

// Parses "YYYY-MM-DD" as a LOCAL date. (new Date("2027-03-14") would treat it
// as UTC midnight, which shows as the previous day in some timezones.)
function parseDateInput(value: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return new Date(value)
  const [, year, month, day] = match
  return new Date(Number(year), Number(month) - 1, Number(day))
}

// 6 -> "6 Days / 5 Nights", 1 -> "1 Day"
export function formatDuration(days: number): string {
  if (days <= 1) return '1 Day'
  const nights = days - 1
  return `${days} Days / ${nights} ${nights === 1 ? 'Night' : 'Nights'}`
}

// Percentage saved, rounded: (31999 -> 27999) = 13
export function discountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price) return null
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}

// "Priya Sharma" -> "PS" (avatar circles)
export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

// Short Indian-style amounts for charts and stat cards:
// 2140000 -> "₹21.4L", 26870000 -> "₹2.69Cr", 85000 -> "₹85K"
export function formatINRCompact(amount: number): string {
  const trim = (value: number, digits: number) => Number(value.toFixed(digits)).toString()
  if (amount >= 1_00_00_000) return `₹${trim(amount / 1_00_00_000, 2)}Cr`
  if (amount >= 1_00_000) return `₹${trim(amount / 1_00_000, 1)}L`
  if (amount >= 1_000) return `₹${trim(amount / 1_000, 1)}K`
  return formatINR(amount)
}
