import { Link } from 'react-router-dom'
import { buttonClasses } from '../components/ui/buttonStyles'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="mt-2 text-2xl font-black tracking-tight text-ink">Page not found</h1>
      <p className="mt-3 text-muted">This admin page doesn't exist.</p>
      <Link to="/" className={buttonClasses('outline', 'md', 'mt-8')}>
        Back to Dashboard
      </Link>
    </div>
  )
}
