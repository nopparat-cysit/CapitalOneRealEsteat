import { HeroSection } from './components/home/hero-section'
import { ServicesSection } from './components/home/services-section'
import { FeaturedProjects } from './components/home/featured-projects'
import { WhyCapitalOne } from './components/home/why-capital-one'
import { CTASection } from './components/home/cta-section'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <FeaturedProjects />
        <WhyCapitalOne />
        <CTASection />
      </main>
    </div>
  )
}