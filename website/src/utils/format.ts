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
  return dateFormatter.format(typeof value === 'string' ? new Date(value) : value)
}
