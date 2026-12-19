import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { CheckList } from '@/components/ui/CheckList'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import {
  AuthorSiteMockup,
  BrandPhoneMockup,
  BrandSiteMockup,
  BrowserFrame,
  LaunchPhoneMockup,
  LaunchSiteMockup,
  PhoneFrame,
  SitePhoneMockup,
} from '@/components/visuals/Mockups'
import {
  AUTHOR_WEBSITE_SERVICES,
  DIGITAL_EXPERIENCE_SERVICES,
  WEBSITE_DESIGN_SERVICES,
} from '@/data/site'
import { cn } from '@/lib/utils'

interface ServiceRowProps {
  index: string
  kicker: string
  title: ReactNode
  description: string
  items: readonly string[]
  ctaLabel: string
  ctaTo: string
  visual: ReactNode
  reverse?: boolean
  footnote: string
}

function ServiceRow({
  index,
  kicker,
  title,
  description,
  items,
  ctaLabel,
  ctaTo,
  visual,
  reverse = false,
  footnote,
}: ServiceRowProps) {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
      <div className={cn('lg:col-span-5', reverse && 'lg:order-2')}>
        <Reveal>
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            <span className="font-display text-sm">{index}</span>
            <span className="h-px w-6 bg-primary/40" aria-hidden="true" />
            <span>{kicker}</span>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h3 className="mt-5 font-display text-[clamp(1.9rem,2.8vw,2.7rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-midnight">
            {title}
          </h3>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="lead mt-5 text-ink-soft">{description}</p>
        </Reveal>

        <Reveal delay={0.18}>
          <CheckList items={items} className="mt-7" />
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8">
            <Button to={ctaTo} icon={<ArrowRight className="h-4 w-4" />}>
              {ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>

      <div className={cn('lg:col-span-7', reverse && 'lg:order-1')}>
        <Reveal delay={0.12} y={28}>
          {visual}
          <p className="mt-3 max-w-2xl text-[11px] leading-relaxed text-ink-soft/75">{footnote}</p>
        </Reveal>
      </div>
    </div>
  )
}

function WebsiteVisual() {
  return (
    <div className="relative aspect-[5/4] overflow-hidden rounded-[4px] bg-[linear-gradient(140deg,#EFE8DC_0%,#E4D9C7_52%,#C8D1C2_100%)]">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#A85A34]/20"
      />
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-12 h-64 w-64 rounded-full border border-[#1D2A22]/10"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-white/40 blur-3xl"
      />

      <div className="absolute left-1/2 top-[47%] w-[85%] -translate-x-1/2 -translate-y-1/2">
        <BrowserFrame url="alder-and-stone.example" tone="light">
          <BrandSiteMockup />
        </BrowserFrame>
      </div>

      <div className="absolute bottom-[5%] right-[4%] w-[18%] max-w-[116px] sm:bottom-[6%] sm:right-[5%]">
        <PhoneFrame>
          <BrandPhoneMockup />
        </PhoneFrame>
      </div>

      <span className="absolute left-5 top-5 hidden rounded-full bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-midnight shadow-sm backdrop-blur sm:left-7 sm:top-7 sm:inline-block">
        Desktop + mobile
      </span>
    </div>
  )
}

function AuthorVisual() {
  return (
    <div className="relative aspect-[5/4] overflow-hidden rounded-[4px] bg-[linear-gradient(140deg,#F8F4FD_0%,#EDE5F8_55%,#DCD0F1_100%)]">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-primary/15"
      />
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-12 h-64 w-64 rounded-full border border-primary/10"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="absolute left-1/2 top-[47%] w-[85%] -translate-x-1/2 -translate-y-1/2">
        <BrowserFrame url="author-website.example" tone="dark">
          <AuthorSiteMockup theme="dark" />
        </BrowserFrame>
      </div>

      <div className="absolute bottom-[5%] right-[4%] w-[18%] max-w-[116px] sm:bottom-[6%] sm:right-[5%]">
        <PhoneFrame>
          <SitePhoneMockup />
        </PhoneFrame>
      </div>

      <span className="absolute left-5 top-5 hidden rounded-full bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-midnight shadow-sm backdrop-blur sm:left-7 sm:top-7 sm:inline-block">
        Editorial + responsive
      </span>
    </div>
  )
}

function ExperienceVisual() {
  return (
    <div className="relative aspect-[5/4] overflow-hidden rounded-[4px] bg-[#0D0818]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(65%_75%_at_74%_36%,rgba(112,0,240,0.45),transparent_66%),radial-gradient(50%_60%_at_8%_100%,rgba(57,0,168,0.4),transparent_72%)]"
      />
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-35" />

      <div className="absolute left-[5%] top-[15%] w-[79%]">
        <BrowserFrame url="launch-page.example" tone="dark">
          <LaunchSiteMockup />
        </BrowserFrame>
      </div>

      <div className="absolute bottom-[5%] right-[4%] w-[18%] max-w-[116px] sm:bottom-[6%] sm:right-[5%]">
        <PhoneFrame>
          <LaunchPhoneMockup />
        </PhoneFrame>
      </div>

      <span className="absolute left-5 top-5 hidden rounded-full border border-white/15 bg-midnight/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 backdrop-blur sm:left-7 sm:top-7 sm:inline-block">
        Landing page + mobile
      </span>
    </div>
  )
}

export function ServicesOverview() {
  return (
    <section
      id="services"
      className="section-light relative scroll-mt-24 overflow-hidden bg-white py-24 text-ink lg:py-32"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-8"
            eyebrow="What we do"
            title={
              <>
                Three services. One goal:{' '}
                <span className="serif-accent text-primary">a website that works.</span>
              </>
            }
            description="Website Design, Author Website, and Digital Experience — built around your goals, your audience, and your budget, never a template."
          />

          <Reveal delay={0.15} className="lg:col-span-4 lg:pb-1">
            <div className="border-l border-primary/25 pl-5">
              <p className="text-sm leading-relaxed text-ink-soft">
                Not sure where to start? Tell us what you need and we’ll recommend the right next
                step.
              </p>
              <Link
                to="/contact"
                className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-violet"
              >
                Start a conversation
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-line pt-16 lg:mt-20 lg:pt-20">
          <ServiceRow
            index="01"
            kicker="Website design"
            title={
              <>
                Website Design{' '}
                <span className="serif-accent block text-primary">Built to attract and convert.</span>
              </>
            }
            description="Fast, beautiful websites for small businesses and growing brands — designed to make a strong first impression and guide visitors toward the next step."
            items={WEBSITE_DESIGN_SERVICES}
            ctaLabel="Explore Website Design"
            ctaTo="/website-design#website-design"
            visual={<WebsiteVisual />}
            footnote="Concept mockup shown. Every website is designed around your own business, goals, and audience."
          />
        </div>

        <div className="mt-20 border-t border-line pt-16 lg:mt-24 lg:pt-24">
          <ServiceRow
            index="02"
            kicker="Author website"
            title={
              <>
                Author Website{' '}
                <span className="serif-accent block text-primary">A home for your books and voice.</span>
              </>
            }
            description="A considered online home for authors — bringing your bio, books, and reader connections together in a space that feels like you."
            items={AUTHOR_WEBSITE_SERVICES}
            ctaLabel="Explore Author Websites"
            ctaTo="/website-design#author-website"
            visual={<AuthorVisual />}
            reverse
            footnote="Concept mockup shown. Your author website is shaped around your own books, voice, and goals."
          />
        </div>

        <div className="mt-20 border-t border-line pt-16 lg:mt-24 lg:pt-24">
          <ServiceRow
            index="03"
            kicker="Digital experience"
            title={
              <>
                Digital Experience{' '}
                <span className="serif-accent block text-primary">Focused journeys that move people.</span>
              </>
            }
            description="Purposeful landing pages, refreshes, and digital journeys that turn attention into enquiries, sign-ups, and loyal fans."
            items={DIGITAL_EXPERIENCE_SERVICES}
            ctaLabel="Explore Digital Experience"
            ctaTo="/website-design#digital-experience"
            visual={<ExperienceVisual />}
            footnote="Concept mockup shown. Landing pages and digital experiences are scoped around your goals."
          />
        </div>
      </div>
    </section>
  )
}
