import { Navigation } from '@/components/navigation'
import { HeroSection } from '@/components/hero-section'
import { ScrollRevealSection } from '@/components/scroll-reveal-section'
import { FeaturedSection } from '@/components/featured-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ScrollRevealSection />
      <FeaturedSection />
      <Footer />
    </main>
  )
}
