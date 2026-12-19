import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Layers,
  MessagesSquare,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react'
import { CtaSection } from '@/components/layout/CtaSection'
import { PageHero } from '@/components/layout/PageHero'
import { Button } from '@/components/ui/Button'
import { PageShell } from '@/components/ui/PageShell'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Seo } from '@/components/ui/Seo'
import { SealBadge, VortexRings } from '@/components/visuals/Decor'
import { BrandSiteMockup, BrowserFrame } from '@/components/visuals/Mockups'
import { SITE } from '@/data/site'

const BELIEFS = [
  {
    icon: Layers,
    title: 'Clean, purposeful design',
    description:
      'We strip away the clutter so what you do and why it matters are easy to see — and easy to act on.',
  },
  {
    icon: Compass,
    title: 'Strategy in every choice',
    description:
      'We think about who your website is for and what they need to do next, then design with that purpose in mind.',
  },
  {
    icon: MessagesSquare,
    title: 'Friendly, honest partnership',
    description:
      'We listen first, communicate plainly, and keep you involved at every stage. No jargon and no pressure.',
  },
]

const AUDIENCES = [
  {
    icon: Store,
    title: 'Small businesses',
    description:
      'You have a real service or craft to offer and need a website that makes a strong first impression and turns interest into enquiries.',
  },
  {
    icon: BookOpen,
    title: 'Authors',
    description:
      'You want a considered online home for your bio, books, and reader connections — one that feels like you and makes your work easy to find.',
  },
  {
    icon: TrendingUp,
    title: 'Growing brands',
    description:
      'You have outgrown a starter site or a template and need a digital presence that matches where you are heading.',
  },
]

function AboutHeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/4.8] w-full max-w-[520px]">
      <VortexRings className="absolute -inset-x-[16%] -top-[12%] h-auto w-[132%] max-w-none text-glow/70" />

      <div className="absolute left-[4%] right-[4%] top-[13%] z-10">
        <BrowserFrame url="alder-and-stone.example" tone="light">
          <BrandSiteMockup />
        </BrowserFrame>
      </div>

      <SealBadge className="absolute right-[1%] top-[1%] z-20 w-[23%] max-w-[118px]" />

      <div className="absolute left-0 top-[5%] z-20 w-[46%] max-w-[238px] rounded-[6px] border border-white/15 bg-midnight/90 p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-5">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-glow/15 text-glow">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </span>
        <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-glow">
          A studio note
        </p>
        <p className="mt-2 font-serif text-[1.08rem] italic leading-snug text-white sm:text-[1.2rem]">
          {SITE.tagline}
        </p>
      </div>

      <div className="absolute bottom-[4%] right-[1%] z-20 w-[43%] max-w-[222px] rounded-[6px] border border-white/15 bg-midnight/90 p-4 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md sm:p-5">
        <ul className="space-y-2.5">
          {['Clean design', 'Smart strategy', 'Friendly service'].map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-xs font-medium text-white/80">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-glow/15 text-glow">
                <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function AboutPage() {
  return (
    <PageShell>
      <Seo
        title="About | Creative Web Design Studio | Vortex Creative Studio"
        description="Vortex Creative Studio is a creative web design studio helping small businesses, authors, and brands stand out online with clean design, smart strategy, and friendly service."
        path="/about"
      />

      <PageHero
        eyebrow="About Vortex Creative Studio"
        title={
          <>
            We help small businesses, authors, and brands{' '}
            <span className="serif-accent block text-glow">stand out online.</span>
          </>
        }
        description="Vortex Creative Studio is a creative web design studio. We combine clean design, smart strategy, and friendly service so your website works as hard as you do."
        actions={
          <>
            <Button to="/contact" size="lg" icon={<ArrowUpRight className="h-4 w-4" />}>
              Start a conversation
            </Button>
            <Button
              to="/#services"
              size="lg"
              variant="outline-light"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Explore our services
            </Button>
          </>
        }
        meta={
          <ul className="flex flex-wrap gap-2.5">
            {['Website Design', 'Author Website', 'Digital Experience'].map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/65"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-glow" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        }
        visual={<AboutHeroVisual />}
      />

      {/* Who we are */}
      <section className="section-light bg-lavender py-24 text-ink lg:py-32">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Who we are"
                title={
                  <>
                    A web design studio built around{' '}
                    <span className="serif-accent text-primary">your goals.</span>
                  </>
                }
              />
            </div>

            <div className="space-y-5 text-[1.02rem] leading-[1.8] text-ink-soft lg:col-span-6 lg:col-start-7">
              <Reveal>
                <p className="lead text-midnight">
                  Vortex Creative Studio is a creative web design studio helping small businesses,
                  authors, and brands stand out online.
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <p>
                  We combine clean design, smart strategy, and friendly service so your website
                  works as hard as you do.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p>
                  Every project starts with listening. Then we craft a site that fits your goals,
                  your audience, and your budget.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <ul className="flex flex-wrap gap-2.5 pt-3">
                  {[
                    'Clean design',
                    'Smart strategy',
                    'Friendly service',
                    'Built around your budget',
                  ].map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-midnight/75"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and beliefs */}
      <section className="section-light bg-white py-24 text-ink lg:py-32">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="How we work"
            title={
              <>
                Helping good businesses and stories{' '}
                <span className="serif-accent text-primary">be found and remembered.</span>
              </>
            }
            description="Everything we do comes back to one idea: your website should work as hard as you do. These beliefs shape how we get there."
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 md:grid-cols-3 lg:mt-16">
            {BELIEFS.map((belief, index) => {
              const Icon = belief.icon
              return (
                <Reveal key={belief.title} delay={index * 0.07}>
                  <article>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/[0.08] text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className="font-display text-xs font-medium text-primary/50"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-midnight">
                      {belief.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
                      {belief.description}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>

          {/* Name story */}
          <Reveal delay={0.12} className="mt-16 lg:mt-20">
            <div className="relative overflow-hidden rounded-[6px] bg-charcoal p-8 text-white sm:p-10 lg:p-12">
              <VortexRings className="pointer-events-none absolute -right-48 -top-40 h-[34rem] w-[34rem] text-glow opacity-40" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/25 blur-[100px]"
              />

              <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                  <p className="eyebrow text-glow">Why “Vortex”?</p>
                  <h3 className="display-md mt-5 text-white">
                    Gravity for{' '}
                    <span className="serif-accent text-glow">your goals.</span>
                  </h3>
                </div>

                <div className="space-y-4 text-[0.95rem] leading-[1.8] text-white/60 lg:col-span-7">
                  <p>
                    A vortex draws things toward a single centre. For us, that centre is what you
                    want your website to achieve.
                  </p>
                  <p>
                    Everything we design and every conversation we start points back to that
                    purpose: helping the right visitor find you, understand what you offer, and
                    feel something when they do. The name is a reminder to keep the work focused,
                    connected, and clear.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who we help */}
      <section className="relative overflow-hidden bg-midnight py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_88%_10%,rgba(112,0,240,0.22),transparent_68%),radial-gradient(42%_48%_at_4%_100%,rgba(57,0,168,0.2),transparent_72%)]"
        />
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" />

        <div className="container-page relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHeading
              theme="on-dark"
              className="lg:col-span-8"
              eyebrow="Who we help"
              title={
                <>
                  For small businesses, authors, and{' '}
                  <span className="serif-accent text-glow">growing brands.</span>
                </>
              }
              description="Whether you are launching, growing, or refreshing your online presence, the common thread is a story worth telling well."
            />

            <Reveal delay={0.15} className="lg:col-span-4 lg:justify-self-end lg:pb-1">
              <p className="border-l border-glow/30 pl-5 font-serif text-lg italic leading-relaxed text-white/70">
                “Your goals may differ. Your need for a website that works hard doesn’t.”
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-7">
            {AUDIENCES.map((audience, index) => {
              const Icon = audience.icon
              return (
                <Reveal key={audience.title} delay={index * 0.07} className="h-full">
                  <article className="flex h-full flex-col rounded-[6px] border border-white/10 bg-white/[0.035] p-6 sm:p-7">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-glow/10 text-glow">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-medium leading-snug tracking-[-0.015em] text-white">
                      {audience.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                      {audience.description}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.1} className="mt-12">
            <div className="flex flex-col items-start gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm leading-relaxed text-white/50">
                Not sure which service fits where you are right now? Tell us what you are building
                and we will help you think it through.
              </p>
              <Button to="/contact" variant="light" icon={<ArrowUpRight className="h-4 w-4" />}>
                Tell us about your project
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection
        eyebrow="Let’s build something that attracts"
        title={
          <>
            Let’s build something{' '}
            <span className="serif-accent">people remember.</span>
          </>
        }
        description="Tell us about your business, your book, or your brand. We will listen first, ask the right questions, and recommend a clear next step."
        primaryLabel="Start a Project"
        primaryTo="/contact"
      />
    </PageShell>
  )
}
