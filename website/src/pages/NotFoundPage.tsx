import { MapPinOff } from 'lucide-react'
import Container from '../components/ui/Container'
import ButtonLink from '../components/ui/ButtonLink'

// Shown for any URL that doesn't match a route.

export default function NotFoundPage() {
  return (
    <Container className="flex flex-col items-center py-24 text-center sm:py-32">
      <span className="flex size-14 items-center justify-center rounded-full bg-sand-100 text-forest-600">
        <MapPinOff className="size-6" aria-hidden="true" />
      </span>
      <p className="mt-6 text-sm font-semibold tracking-widest text-forest-600 uppercase">404</p>
      <h1 className="mt-2 text-4xl font-semibold">Looks like you&apos;re off the map</h1>
      <p className="mt-3 max-w-md text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <ButtonLink to="/" className="mt-8">
        Back to Home
      </ButtonLink>
    </Container>
  )
}
