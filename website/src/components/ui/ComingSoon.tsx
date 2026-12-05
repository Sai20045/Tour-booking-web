import { Hammer } from 'lucide-react'
import Container from './Container'
import ButtonLink from './ButtonLink'

// Temporary page for routes we haven't built yet.
// Lets us wire up all navigation now and replace pages one at a time.

interface ComingSoonProps {
  title: string
}

export default function ComingSoon({ title }: ComingSoonProps) {
  return (
    <Container className="flex flex-col items-center py-24 text-center sm:py-32">
      <span className="flex size-14 items-center justify-center rounded-full bg-forest-50 text-forest-600">
        <Hammer className="size-6" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-4xl font-semibold">{title}</h1>
      <p className="mt-3 max-w-md text-muted">
        This page is under construction. Check back soon.
      </p>
      <ButtonLink to="/" variant="outline" className="mt-8">
        Back to Home
      </ButtonLink>
    </Container>
  )
}
