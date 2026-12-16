import { Hammer } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonClasses } from './buttonStyles'

// Temporary page for admin sections we haven't built yet.

export default function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <Hammer className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-2xl font-black tracking-tight text-ink">{title}</h1>
      <p className="mt-3 max-w-md text-muted">This section is under construction.</p>
      <Link to="/" className={buttonClasses('outline', 'md', 'mt-8')}>
        Back to Dashboard
      </Link>
    </div>
  )
}
