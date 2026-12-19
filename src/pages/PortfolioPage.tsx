import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Info,
  Layers,
  ShieldCheck,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CtaSection } from '@/components/layout/CtaSection'
import { PageHero } from '@/components/layout/PageHero'
import { Button } from '@/components/ui/Button'
import { CheckList } from '@/components/ui/CheckList'
import { PageShell } from '@/components/ui/PageShell'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Seo } from '@/components/ui/Seo'
import { VortexRings } from '@/components/visuals/Decor'
import { ProjectVisual } from '@/components/visuals/ProjectVisual'
import {
  PROJECTS,
  type Project,
  type ProjectCategory,
  type ServiceValue,
} from '@/data/site'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

type FilterValue = 'all' | ProjectCategory

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All concepts' },
  { value: 'website', label: 'Websites' },
  { value: 'landing', label: 'Landing pages' },
]

const PROJECT_CTA_LABELS: Record<ServiceValue, string> = {
  'website-design': 'Start a website project',
  'author-website': 'Start an author website',
  'digital-experience': 'Plan a digital experience',
  general: 'Start a conversation',
}

const DESIGN_PRINCIPLES = [
  {
    icon: Compass,
    title: 'Purpose before decoration',
    description:
      'Every layout starts with your goals and your audience. Visual choices follow the message, never the other way around.',
  },
  {
    icon: Layers,
    title: 'Clarity for the visitor',
    description:
      'Concepts are built around what a visitor wants to do next — explore a service, discover a book, or get in touch.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest by default',
    description:
      'No invented reviews, borrowed credibility, or fake client results. Concept work is always labelled as concept work.',
  },
]

function PortfolioHeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/4.6] w-full max-w-[540px]">
      <VortexRings className="absolute -inset-x-[16%] -top-[12%] h-auto w-[132%] max-w-none text-glow/70" />

      <div className="absolute left-0 top-[3%] w-[62%] -rotate-[3deg] overflow-hidden rounded-[4px] border border-white/10 shadow-[0_35px_70px_-30px_rgba(0,0,0,0.9)]">
        <ProjectVisual kind="portfolio" />
      </div>

      <div className="absolute right-0 top-[27%] z-10 w-[58%] rotate-[3deg] overflow-hidden rounded-[4px] border border-white/10 shadow-[0_35px_70px_-28px_rgba(0,0,0,0.9)]">
        <ProjectVisual kind="launch" />
      </div>

      <div className="absolute bottom-[1%] left-[7%] z-20 w-[61%] -rotate-[1.5deg] overflow-hidden rounded-[4px] border border-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.95)]">
        <ProjectVisual kind="business" />
      </div>

      <div className="absolute bottom-[3%] right-[1%] z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-midnight/85 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-glow" aria-hidden="true" />
        3 concept projects
      </div>
    </div>
  )
}

interface ProjectShowcaseProps {
  project: Project
  index: number
}

function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const shouldReduceMotion = useReducedMotion()
  const isReversed = index % 2 === 1
  const ctaHref = `/contact?service=${project.contactService}`

  return (
    <motion.article
      id={project.id}
      layout={shouldReduceMotion ? undefined : 'position'}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: EASE_OUT }}
      className="scroll-mt-28"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className={cn('lg:col-span-7', isReversed && 'lg:order-2')}>
          <div className="overflow-hidden rounded-[4px] border border-line">
            <ProjectVisual kind={project.visual} />
          </div>
        </div>

        <div className={cn('lg:col-span-5', isReversed && 'lg:order-1')}>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-midnight px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-glow" aria-hidden="true" />
              {project.statusLabel}
            </span>
            <span className="rounded-full border border-line bg-lavender px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
              {project.categoryLabel}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            <span className="font-display text-sm">{project.number}</span>
            <span className="h-px w-6 bg-primary/40" aria-hidden="true" />
            <span>{project.type}</span>
          </div>

          <h2 className="display-md mt-4 text-midnight">{project.title}</h2>

          <p className="mt-4 text-[0.98rem] leading-[1.75] text-ink-soft">{project.description}</p>

          <div className="mt-7 border-t border-line pt-6">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-midnight">
              Design objective
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{project.objective}</p>
          </div>

          <div className="mt-6 border-t border-line pt-6">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-midnight">
              Explored in this concept
            </h3>
            <CheckList items={project.features} className="mt-4" />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to={ctaHref} icon={<ArrowUpRight className="h-4 w-4" />}>
              {PROJECT_CTA_LABELS[project.contactService]}
            </Button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink-soft/75">
            This is an illustrative concept project created by Vortex Creative Studio. It is not a
            client engagement, and no results or outcomes are claimed.
          </p>
        </div>
      </div>
    </motion.article>
  )
}

export default function PortfolioPage() {
  const [filter, setFilter] = useState<FilterValue>('all')

  const visibleProjects = PROJECTS.filter((project) =>
    filter === 'all' ? true : project.category === filter,
  )

  const countFor = (value: FilterValue) =>
    value === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((project) => project.category === value).length

  return (
    <PageShell>
      <Seo
        title="Concept Portfolio | Website & Landing Page Demos | Vortex Creative Studio"
        description="Explore original concept projects by Vortex Creative Studio: a fiction author portfolio, a book launch landing page, and a growing brand website. All demos, no client claims."
        path="/portfolio"
      />

      <PageHero
        eyebrow="Our work — concept demonstrations"
        title={
          <>
            Original concepts.{' '}
            <span className="serif-accent block text-glow">Real design thinking.</span>
          </>
        }
        description="A look at what a Vortex project can feel like. Every piece in this portfolio is an original concept demonstration created to explore how businesses, authors, and brands can show up online — not a client engagement."
        actions={
          <>
            <Button to="/contact" size="lg" icon={<ArrowUpRight className="h-4 w-4" />}>
              Start a Project
            </Button>
            <Button
              to="/portfolio#work"
              size="lg"
              variant="outline-light"
              icon={<ArrowDown className="h-4 w-4" />}
            >
              Explore the concepts
            </Button>
          </>
        }
        meta={
          <p className="inline-flex max-w-xl items-start gap-2.5 rounded-[6px] border border-white/10 bg-white/[0.04] px-4 py-3 text-xs leading-relaxed text-white/60">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-glow" aria-hidden="true" />
            <span>
              Concept projects only. No client names, testimonials, statistics, or results are
              represented anywhere on this page.
            </span>
          </p>
        }
        visual={<PortfolioHeroVisual />}
      />

      {/* Work */}
      <section
        id="work"
        className="section-light scroll-mt-24 bg-white py-24 text-ink lg:py-32"
      >
        <div className="container-page">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Selected concepts"
              title={
                <>
                  Three ways a brand or story can show up{' '}
                  <span className="serif-accent text-primary">online.</span>
                </>
              }
              description="Each concept explores a different need: an author’s body of work, a single book launch, and a growing small business. Filter by type to take a closer look."
            />

            <Reveal delay={0.15} className="shrink-0">
              <div
                role="group"
                aria-label="Filter concept projects by type"
                className="inline-flex flex-wrap rounded-full border border-line bg-lavender p-1"
              >
                {FILTERS.map((option) => {
                  const active = filter === option.value
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(option.value)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors duration-200',
                        active
                          ? 'bg-midnight text-white'
                          : 'text-ink-soft hover:text-midnight',
                      )}
                    >
                      {option.label}
                      <span
                        className={cn(
                          'text-[10px] font-medium',
                          active ? 'text-glow' : 'text-ink-soft/55',
                        )}
                        aria-hidden="true"
                      >
                        {countFor(option.value)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </Reveal>
          </div>

          <div className="mt-9 flex items-start gap-3 rounded-[6px] border border-primary/15 bg-lavender px-5 py-4 text-sm leading-relaxed text-ink-soft sm:items-center">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary sm:mt-0" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-midnight">A note on this portfolio:</strong>{' '}
              These are self-initiated concept demonstrations, not client projects. They show how
              we think about design, not results we have delivered for paying clients. Fictional
              brand names, book titles, and author names are used for illustration only.
            </p>
          </div>

          <p className="sr-only" aria-live="polite">
            Showing {visibleProjects.length}{' '}
            {visibleProjects.length === 1 ? 'concept project' : 'concept projects'}.
          </p>

          <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
            <AnimatePresence initial={false}>
              {visibleProjects.map((project) => (
                <ProjectShowcase
                  key={project.id}
                  project={project}
                  index={PROJECTS.indexOf(project)}
                />
              ))}
            </AnimatePresence>
          </div>

          <Reveal delay={0.06} className="mt-16 lg:mt-20">
            <p className="flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-sm text-ink-soft sm:flex-row sm:items-center">
              <span>
                Want to see how these ideas could translate to your own business, book, or brand?
              </span>
              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center gap-2 font-semibold text-primary transition-colors hover:text-violet"
              >
                Start a conversation
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Design principles */}
      <section className="relative overflow-hidden bg-charcoal py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_55%_at_10%_0%,rgba(112,0,240,0.2),transparent_68%),radial-gradient(45%_50%_at_94%_100%,rgba(57,0,168,0.2),transparent_72%)]"
        />
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" />

        <div className="container-page relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <SectionHeading
                theme="on-dark"
                eyebrow="Behind the concepts"
                title={
                  <>
                    What these concepts{' '}
                    <span className="serif-accent text-glow">have in common.</span>
                  </>
                }
                description="Different formats, one consistent approach to thoughtful web design."
              />
            </div>

            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8 lg:gap-7">
              {DESIGN_PRINCIPLES.map((principle, index) => {
                const Icon = principle.icon
                return (
                  <Reveal key={principle.title} delay={index * 0.07}>
                    <article className="border-t border-white/12 pt-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-glow/10 text-glow">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span
                          className="font-display text-xs font-medium text-white/30"
                          aria-hidden="true"
                        >
                          0{index + 1}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-medium leading-snug tracking-[-0.015em] text-white">
                        {principle.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-white/55">
                        {principle.description}
                      </p>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Your project could be next"
        title={
          <>
            Have a project in mind?{' '}
            <span className="serif-accent">Let’s shape it together.</span>
          </>
        }
        description="The concepts on this page are where we explore ideas. Your project is where we build something real — shaped around your goals, your audience, and your voice."
        primaryLabel="Start a Project"
        primaryTo="/contact"
      />
    </PageShell>
  )
}
