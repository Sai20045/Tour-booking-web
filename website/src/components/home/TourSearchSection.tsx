import Container from '../ui/Container'
import TourSearchForm from './TourSearchForm'

// Positions the search form so it overlaps the bottom of the hero image
// (negative top margin + z-index), a common modern travel-site pattern.

export default function TourSearchSection() {
  return (
    <section aria-label="Find a tour" className="relative z-10 -mt-24 sm:-mt-20">
      <Container>
        <div className="mx-auto max-w-6xl px-0 sm:px-6 motion-safe:animate-fade-up motion-safe:[animation-delay:600ms]">
          <TourSearchForm />
        </div>
      </Container>
    </section>
  )
}
