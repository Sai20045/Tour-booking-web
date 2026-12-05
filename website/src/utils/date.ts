// Date helpers.

// Returns a date as "YYYY-MM-DD" in the user's LOCAL timezone.
// This is the format <input type="date"> uses for its value/min/max.
// (We avoid toISOString() because it converts to UTC, which can shift
// the date by a day depending on where the user is.)
export function toDateInputValue(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getTodayInputValue(): string {
  return toDateInputValue(new Date())
}
