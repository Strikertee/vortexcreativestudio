import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Layers,
  Mail,
  Monitor,
  Palette,
  PenTool,
  Rocket,
  Search,
  Sparkles,
  Store,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { CtaSection } from '@/components/layout/CtaSection'
import { PageHero } from '@/components/layout/PageHero'
import { Button } from '@/components/ui/Button'
import { FaqAccordion } from '@/components/ui/FaqAccordion'
import { PageShell } from '@/components/ui/PageShell'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Seo } from '@/components/ui/Seo'
import { SealBadge, VortexRings } from '@/components/visuals/Decor'
import {
  BrandPhoneMockup,
  BrandSiteMockup,
  BrowserFrame,
  PhoneFrame,
} from '@/components/visuals/Mockups'
import { ProjectVisual } from '@/components/visuals/ProjectVisual'
import {
  WebsiteTypePreview,
  type WebsiteTypeVariant,
} from '@/components/visuals/WebsiteTypePreview'
import {
  PROJECTS,
  WEBSITE_DESIGN_FAQS,
  type ServiceValue,
} from '@/data/site'

const HERO_META = [
  { icon: Monitor, label: 'Responsive by design' },
  { icon: Users, label: 'Small businesses, authors & brands' },
  { icon: Mail, label: 'Quote-based scope' },
]

interface ServicePillar {
  id: string
  icon: typeof Store
  kicker: string
  title: string
  description: string
  features: string[]
  ctaLabel: string
  ctaTo: string
}

const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'website-design',
    icon: Store,
    kicker: 'For small businesses & growing brands',
    title: 'Website Design',
    description:
      'A complete, polished website that explains what you do, builds trust, and guides visitors toward getting in touch or buying.',
    features: [
      'Custom, goal-led website design',
      'Responsive on every screen',
      'Clear calls to action',
    ],
    ctaLabel: 'Start a website project',
    ctaTo: '/contact?service=website-design',
  },
  {
    id: 'author-website',
    icon: BookOpen,
    kicker: 'For authors & writers',
    title: 'Author Website',
    description:
      'A considered online home for your bio, books, and reader connections — designed to make your work easy to discover and remember.',
    features: [
      'Book showcase and catalogue',
      'Author bio, press, and media',
      'Reader links and newsletter sign-up',
    ],
    ctaLabel: 'Start an author website',
    ctaTo: '/contact?service=author-website',
  },
  {
    id: 'digital-experience',
    icon: Sparkles,
    kicker: 'For launches & growing brands',
    title: 'Digital Experience',
    description:
      'Focused landing pages and thoughtful digital journeys that turn attention into enquiries, sign-ups, and loyal fans.',
    features: [
      'Landing pages with one clear goal',
      'Website refreshes and redesigns',
      'Mobile-first interactions',
    ],
    ctaLabel: 'Plan a digital experience',
    ctaTo: '/contact?service=digital-experience',
  },
]

const WEBSITE_REASONS = [
  {
    number: '01',
    title: 'A strong first impression',
    description:
      'Show up with a clear, polished website that makes your business, book, or brand feel credible from the first click.',
  },
  {
    number: '02',
    title: 'Clarity for your visitors',
    description:
      'Guide people through what you offer with straightforward navigation and an obvious next step — whether that is getting in touch, buying, or joining your list.',
  },
  {
    number: '03',
    title: 'A home you control',
    description:
      'Your website is the one place online where your story is not shaped by an algorithm, a marketplace layout, or a social feed.',
  },
  {
    number: '04',
    title: 'Built to grow with you',
    description:
      'Add new services, books, or launches without starting over. Your site is structured to grow with your goals.',
  },
]

interface SiteType {
  icon: typeof Store
  variant: WebsiteTypeVariant
  service: ServiceValue
  number: string
  title: string
  description: string
  features: string[]
}

const SITE_TYPES: SiteType[] = [
  {
    icon: Store,
    variant: 'business',
    service: 'website-design',
    number: '01',
    title: 'Small Business Website',
    description:
      'A clear, polished website for a service or product business — designed to build trust and turn visitors into enquiries.',
    features: ['Services & story', 'Enquiry form', 'Clear calls to action', 'Mobile-ready'],
  },
  {
    icon: BookOpen,
    variant: 'author',
    service: 'author-website',
    number: '02',
    title: 'Author Website',
    description:
      'A considered online home for authors — bringing your bio, books, and reader links together in one place.',
    features: ['Author bio', 'Book showcase', 'Reader links', 'Newsletter sign-up'],
  },
  {
    icon: Layers,
    variant: 'showcase',
    service: 'website-design',
    number: '03',
    title: 'Portfolio & Showcase Website',
    description:
      'A visual, editorial website for creative businesses, professionals, and growing brands with work worth showing.',
    features: ['Selected work', 'Story & approach', 'Enquiry link', 'Responsive gallery'],
  },
  {
    icon: Rocket,
    variant: 'launch',
    service: 'digital-experience',
    number: '04',
    title: 'Landing Page & Launch',
    description:
      'A focused page for a launch, event, or new offer — built around one message and one clear action.',
    features: ['One clear goal', 'Lead capture', 'Fast-loading layout', 'Shareable design'],
  },
]

const DESIGN_STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery & content',
    description:
      'We learn about your business, book, or brand, your audience, and what the site needs to do.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Creative direction',
    description:
      'We agree on the visual mood, site structure, and priorities before design begins.',
  },
  {
    number: '03',
    icon: PenTool,
    title: 'Design concept',
    description:
      'You see a considered design direction shaped around your goals and your brand.',
  },
  {
    number: '04',
    icon: Layers,
    title: 'Build & refine',
    description:
      'We develop the site, test it across screen sizes, and refine the details together.',
  },
  {
    number: '05',
    icon: Rocket,
    title: 'Launch & handover',
    description:
      'We prepare the site for launch and leave you with a clear, documented handover.',
  },
]

function WebsiteHeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/4.9] w-full max-w-[560px]">
      <VortexRings className="absolute -inset-x-[16%] -top-[10%] h-auto w-[132%] max-w-none text-glow/70" />

      <div className="absolute left-[2%] top-[11%] z-10 w-[88%]">
        <BrowserFrame url="alder-and-stone.example" tone="light">
          <BrandSiteMockup />
        </BrowserFrame>
      </div>

      <SealBadge className="absolute right-[1%] top-[1%] z-20 w-[21%] max-w-[112px]" />

      <span className="absolute left-[5%] top-[4%] z-20 rounded-full border border-white/15 bg-midnight/75 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
        Concept mockup
      </span>

      <div className="absolute bottom-[1%] right-[2%] z-20 w-[25%] max-w-[148px] rotate-[2deg]">
        <PhoneFrame>
          <BrandPhoneMockup />
        </PhoneFrame>
      </div>

      <div className="absolute bottom-[7%] left-0 z-20 hidden w-[48%] max-w-[246px] rounded-[6px] border border-white/15 bg-midnight/90 p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md sm:block sm:p-5">
        <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-glow">
          <Monitor className="h-4 w-4" aria-hidden="true" />
          Desktop + mobile
        </p>
        <p className="mt-2 font-display text-[1.02rem] font-medium leading-snug text-white sm:text-[1.1rem]">
          One home for your business, book, or brand.
        </p>
      </div>
    </div>
  )
}

function HeroMeta() {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {HERO_META.map((item) => {
        const Icon = item.icon
        return (
          <li
            key={item.label}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/65"
          >
            <Icon className="h-3.5 w-3.5 text-glow" aria-hidden="true" />
            {item.label}
          </li>
        )
      })}
    </ul>
  )
}

function SiteTypeCard({ type, index }: { type: SiteType; index: number }) {
  const Icon = type.icon
  const preview = <WebsiteTypePreview variant={type.variant} />

  return (
    <Reveal delay={(index % 2) * 0.07} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-line bg-white transition-shadow duration-300 hover:shadow-[0_34px_65px_-42px_rgba(23,19,31,0.4)]">
        <Link
          to={`/contact?service=${type.service}`}
          aria-label={`Ask about a ${type.title}`}
          className="relative block overflow-hidden border-b border-line"
        >
          {preview}
        </Link>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/[0.08] text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-xs font-medium text-primary/50" aria-hidden="true">
              {type.number}
            </span>
          </div>

          <h3 className="mt-5 font-display text-[1.3rem] font-medium leading-snug tracking-[-0.02em] text-midnight">
            {type.title}
          </h3>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{type.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {type.features.map((feature) => (
              <li
                key={feature}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-lavender/70 px-3 py-1.5 text-xs font-medium text-midnight/75"
              >
                <Check className="h-3 w-3 text-primary" strokeWidth={2.5} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <Link
              to={`/contact?service=${type.service}`}
              className="group/link inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-violet"
            >
              Discuss this direction
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function WebsiteDesignPage() {
  return (
    <PageShell>
      <Seo
        title="Website Design, Author Websites & Digital Experience | Vortex Creative Studio"
        description="Vortex Creative Studio designs fast, beautiful websites for small businesses, authors, and growing brands: website design, author websites, and digital experiences that attract and convert."
        path="/website-design"
      />

      <PageHero
        eyebrow="Website Design | Author Website | Digital Experience"
        title={
          <>
            A website as considered{' '}
            <span className="serif-accent block text-glow">as what you do.</span>
          </>
        }
        description="Fast, beautiful websites that pull visitors in and turn them into customers, readers, and fans — shaped around your goals, your audience, and your budget."
        actions={
          <>
            <Button
              to="/contact?service=website-design"
              size="lg"
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              Request a Quote
            </Button>
            <Button
              to="/portfolio"
              size="lg"
              variant="outline-light"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              View concept work
            </Button>
          </>
        }
        meta={<HeroMeta />}
        visual={<WebsiteHeroVisual />}
      />

      {/* Service pillars */}
      <section className="section-light bg-white py-24 text-ink lg:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Website Design, Author Website, and{' '}
                <span className="serif-accent text-primary">Digital Experience.</span>
              </>
            }
            description="Three ways we help small businesses, authors, and growing brands stand out online — each shaped around your goals, your audience, and your budget."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7">
            {SERVICE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <Reveal key={pillar.id} delay={index * 0.07} className="h-full">
                  <article
                    id={pillar.id}
                    className="flex h-full scroll-mt-28 flex-col rounded-[6px] border border-line bg-lavender/70 p-7 transition-[border-color,box-shadow] duration-300 hover:border-primary/25 hover:shadow-[0_34px_65px_-45px_rgba(23,19,31,0.4)]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-primary shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className="font-display text-xs font-medium text-primary/50"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
                      {pillar.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-[1.5rem] font-medium leading-snug tracking-[-0.02em] text-midnight">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                      {pillar.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {pillar.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-midnight/80"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <Link
                        to={pillar.ctaTo}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-violet"
                      >
                        {pillar.ctaLabel}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why a website */}
      <section className="section-light bg-lavender py-24 text-ink lg:py-32">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why a website that works"
            title={
              <>
                Your website should work{' '}
                <span className="serif-accent text-primary">as hard as you do.</span>
              </>
            }
            description="It is often the first place people meet your business, your book, or your brand. A thoughtful website builds trust in seconds and makes the next step obvious."
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 lg:mt-16 lg:gap-x-14">
            {WEBSITE_REASONS.map((reason, index) => (
              <Reveal key={reason.number} delay={index * 0.06}>
                <article className="flex gap-5">
                  <span
                    className="font-serif text-[1.85rem] italic leading-none text-primary/70"
                    aria-hidden="true"
                  >
                    {reason.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-midnight">
                      {reason.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-[0.95rem] leading-relaxed text-ink-soft">
                      {reason.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-12">
            <p className="flex items-start gap-2.5 border-t border-line pt-6 text-sm leading-relaxed text-ink-soft">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              Your website complements your social, retailer, and marketplace profiles; it does not
              need to replace them. We design it to work alongside the places people already find
              you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Website types */}
      <section className="section-light bg-white py-24 text-ink lg:py-32">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              eyebrow="What we build"
              title={
                <>
                  Websites shaped around{' '}
                  <span className="serif-accent text-primary">your goals.</span>
                </>
              }
              description="Four common directions, each tailored to your business, book, or brand. Not sure which fits? We will recommend one after learning about your project."
            />

            <Reveal delay={0.15} className="lg:col-span-4 lg:justify-self-end lg:pb-1">
              <div className="inline-flex items-center gap-2 rounded-full border border-line bg-lavender px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                Concept previews shown
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:mt-16 lg:gap-9">
            {SITE_TYPES.map((type, index) => (
              <SiteTypeCard key={type.title} type={type} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative overflow-hidden bg-midnight py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(52%_58%_at_86%_8%,rgba(112,0,240,0.22),transparent_68%),radial-gradient(42%_48%_at_2%_100%,rgba(57,0,168,0.2),transparent_72%)]"
        />
        <VortexRings className="pointer-events-none absolute -left-52 top-0 h-[38rem] w-[38rem] text-glow opacity-35" />
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" />

        <div className="container-page relative">
          <SectionHeading
            theme="on-dark"
            eyebrow="The design process"
            title={
              <>
                From first idea to a site you are{' '}
                <span className="serif-accent text-glow">proud to share.</span>
              </>
            }
            description="A collaborative, step-by-step process with clear decisions, no jargon, and plenty of room for your voice."
          />

          <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5 lg:gap-x-7">
            {DESIGN_STEPS.map((step, index) => {
              const Icon = step.icon
              return (
                <Reveal key={step.number} delay={index * 0.06}>
                  <li className="relative border-t border-white/12 pt-7">
                    <span
                      aria-hidden="true"
                      className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-glow shadow-[0_0_0_5px_rgba(185,138,255,0.14)]"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-[2.2rem] italic leading-none text-glow/80">
                        {step.number}
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-glow/10 text-glow">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-medium leading-snug tracking-[-0.015em] text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-white/55">
                      {step.description}
                    </p>
                  </li>
                </Reveal>
              )
            })}
          </ol>

          <Reveal delay={0.1} className="mt-14">
            <div className="flex flex-col items-start gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm leading-relaxed text-white/50">
                A detailed scope, timeline, and quote follow our initial conversation. Every
                project is priced around what your website actually needs.
              </p>
              <Button
                to="/contact?service=website-design"
                variant="light"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Request a Quote
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Demos */}
      <section className="section-light bg-lavender py-24 text-ink lg:py-32">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              className="lg:col-span-8"
              eyebrow="Example demonstrations"
              title={
                <>
                  See the direction{' '}
                  <span className="serif-accent text-primary">in practice.</span>
                </>
              }
              description="Three concept projects showing how a website can feel for an author, a launch, and a growing brand. All are original demonstrations, not client engagements."
            />

            <Reveal delay={0.15} className="lg:col-span-4 lg:justify-self-end lg:pb-1">
              <Button to="/portfolio" variant="outline-dark" icon={<ArrowUpRight className="h-4 w-4" />}>
                Explore all concept work
              </Button>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.08}>
                <article className="h-full">
                  <Link to={`/portfolio#${project.id}`} className="group flex h-full flex-col">
                    <div className="overflow-hidden rounded-[4px]">
                      <ProjectVisual
                        kind={project.visual}
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.2em]">
                      <span className="text-primary">{project.statusLabel}</span>
                      <span className="text-ink-soft/70">
                        {project.categoryLabel} · {project.number}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[1.45rem] font-medium leading-snug tracking-[-0.02em] text-midnight transition-colors duration-300 group-hover:text-primary">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
                      {project.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      View the concept
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-light bg-white py-24 text-ink lg:py-32">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Questions"
                title={
                  <>
                    Questions before{' '}
                    <span className="serif-accent text-primary">we begin.</span>
                  </>
                }
                description="A few helpful answers about scope, content, and what it is like to build a website with Vortex."
              />
              <Reveal delay={0.18} className="mt-8">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Have a question that is not here?{' '}
                  <a
                    href="mailto:vortex.webstudio3@gmail.com"
                    className="link-editorial font-semibold text-primary"
                  >
                    Email us
                  </a>{' '}
                  or send a message on WhatsApp — we are happy to talk it through.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <Reveal delay={0.08}>
                <FaqAccordion items={WEBSITE_DESIGN_FAQS} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Let’s build something that works"
        title={
          <>
            Ready to build a website{' '}
            <span className="serif-accent">that attracts?</span>
          </>
        }
        description="Tell us about your goals, your audience, and what you want your website to do. We will follow up with the right questions and a clear next step."
        primaryLabel="Request a Quote"
        primaryTo="/contact?service=website-design"
      />
    </PageShell>
  )
}
