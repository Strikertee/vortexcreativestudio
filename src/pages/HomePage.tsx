import { CtaSection } from '@/components/layout/CtaSection'
import { FeaturedWork } from '@/components/sections/home/FeaturedWork'
import { HeroHome } from '@/components/sections/home/HeroHome'
import { IntroSection } from '@/components/sections/home/IntroSection'
import { ProcessSection } from '@/components/sections/home/ProcessSection'
import { ServicesOverview } from '@/components/sections/home/ServicesOverview'
import { WhyVortex } from '@/components/sections/home/WhyVortex'
import { PageShell } from '@/components/ui/PageShell'
import { Seo } from '@/components/ui/Seo'

export default function HomePage() {
  return (
    <PageShell>
      <Seo
        title="Vortex Creative Studio | Website Design & Digital Experience"
        description="Vortex Creative Studio is a creative web design studio building fast, beautiful websites for small businesses, authors, and growing brands. Website design, author websites, and digital experiences that attract."
        path="/"
      />

      <HeroHome />
      <IntroSection />
      <ServicesOverview />
      <FeaturedWork />
      <WhyVortex />
      <ProcessSection />

      <CtaSection
        eyebrow="Let’s begin"
        title={
          <>
            Your next website{' '}
            <span className="serif-accent">starts here.</span>
          </>
        }
        description="Tell us about your business, your book, or your brand. We will listen first and help you find the right next step."
        primaryLabel="Start a Project"
        primaryTo="/contact"
      />
    </PageShell>
  )
}
