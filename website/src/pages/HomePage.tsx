import HeroSection from '../components/home/HeroSection'
import TourSearchSection from '../components/home/TourSearchSection'

// The homepage is just a list of sections, top to bottom.
// Each section is its own component in components/home/.
// Coming next: Popular Destinations, Featured Tours, Why Choose Us,
// Special Offers, Testimonials, Newsletter.

export default function HomePage() {
  return (
    <div className="pb-24">
      <HeroSection />
      <TourSearchSection />
    </div>
  )
}
