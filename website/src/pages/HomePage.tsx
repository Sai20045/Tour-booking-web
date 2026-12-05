import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import ButtonLink from '../components/ui/ButtonLink'

// Temporary homepage. In the next steps we replace this with real sections:
// Hero, Search, Popular Destinations, Featured Tours, Why Choose Us,
// Special Offers, Testimonials, Newsletter.

export default function HomePage() {
  return (
    <section className="bg-sand-50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Layout ready"
          title="Navbar, Footer and routing are working"
          subtitle="Resize the window to test the mobile menu, then click the nav links to try each route."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/tours" size="lg">
            Book Now
          </ButtonLink>
          <ButtonLink to="/destinations" size="lg" variant="outline">
            Explore Destinations
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
