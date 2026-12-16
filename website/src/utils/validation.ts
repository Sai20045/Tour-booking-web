// Form checks for the website. They mirror the backend's rules
// (backend/src/lib/validation.ts) so visitors see problems while typing;
// the server still re-checks everything.

// ---------- Name ----------

export function validateName(value: string): string | null {
  const name = value.trim()
  if (!name) return 'Enter your full name'
  if (name.length < 2) return 'Name is too short'
  if (name.length > 100) return 'Name must be 100 characters or fewer'
  if (/\d/.test(name)) return 'Name should not contain numbers'
  return null
}

// ---------- Email ----------

// Same shape the backend accepts: local part, @, domain with a dot and a 2+ letter ending.
const EMAIL_PATTERN = /^(?!\.)(?!.*\.\.)[A-Za-z0-9_'+\-.]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/

export function validateEmail(value: string): string | null {
  const email = value.trim()
  if (!email) return 'Enter your email address'
  if (email.length > 254) return 'Email address is too long'
  if (/\s/.test(email)) return 'Email address cannot contain spaces'
  if (!email.includes('@')) return 'Email address must include "@", e.g. name@gmail.com'
  if (!EMAIL_PATTERN.test(email)) return 'Enter a valid email address, e.g. name@gmail.com'
  return null
}

// Common misspellings of popular email providers in India.
const DOMAIN_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'gmail.in': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yahoo.co': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmal.com': 'hotmail.com',
  'hotmail.co': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'outlook.co': 'outlook.com',
  'rediffmial.com': 'rediffmail.com',
  'redifmail.com': 'rediffmail.com',
}

// "name@gmial.com" -> "name@gmail.com"; null when nothing looks mistyped.
export function suggestEmail(value: string): string | null {
  const email = value.trim().toLowerCase()
  const at = email.lastIndexOf('@')
  if (at < 1) return null
  const fixed = DOMAIN_TYPOS[email.slice(at + 1)]
  return fixed ? `${email.slice(0, at)}@${fixed}` : null
}

// ---------- Indian mobile number ----------

// Keeps only the 10-digit mobile number from whatever was typed or pasted:
// "+91 98765-43210", "919876543210", "09876543210" and "98765 43210" all give "9876543210".
export function toMobileDigits(value: string): string {
  let digits = value.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return digits.slice(0, 10)
}

// "9876543210" -> "98765 43210" (how Indian mobiles are usually written)
export function formatMobile(digits: string): string {
  return digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits
}

export function validateMobile(digits: string): string | null {
  if (!digits) return 'Enter your mobile number'
  if (digits.length < 10) return `Mobile number must have 10 digits (you entered ${digits.length})`
  if (!/^[6-9]/.test(digits)) return 'Indian mobile numbers start with 6, 7, 8 or 9'
  return null
}
