import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cn } from '../../utils/cn'

// Brand logo, used in both the Navbar (dark text) and Footer (light text).

interface LogoProps {
  variant?: 'dark' | 'light'
  onClick?: () => void
}

export default function Logo({ variant = 'dark', onClick }: LogoProps) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2" aria-label="Wanderly home">
      <span className="flex size-9 items-center justify-center rounded-full bg-forest-600 text-white">
        <Compass className="size-5" aria-hidden="true" />
      </span>
      <span
        className={cn(
          'font-display text-2xl font-semibold',
          variant === 'dark' ? 'text-ink' : 'text-white',
        )}
      >
        Wanderly
      </span>
    </Link>
  )
}
