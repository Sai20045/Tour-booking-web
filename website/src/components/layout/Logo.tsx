import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSiteContent } from '../../hooks/useCatalog'
import { cn } from '../../utils/cn'

// Brand logo: dark text on light backgrounds, white text over photos / in the footer.

interface LogoProps {
  variant?: 'dark' | 'light'
  onClick?: () => void
}

export default function Logo({ variant = 'dark', onClick }: LogoProps) {
  const { siteName } = useSiteContent().general
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label={`${siteName} home`}>
      <span className="flex size-10 items-center justify-center rounded-xl bg-linear-to-br from-brand-500 to-brand-700 text-white shadow-glow">
        <Compass className="size-5 transition-transform duration-700 ease-out group-hover:rotate-[360deg]" aria-hidden="true" />
      </span>
      <span
        className={cn(
          'text-xl font-extrabold tracking-tight transition-colors',
          variant === 'dark' ? 'text-ink' : 'text-white',
        )}
      >
        {siteName}
      </span>
    </Link>
  )
}
