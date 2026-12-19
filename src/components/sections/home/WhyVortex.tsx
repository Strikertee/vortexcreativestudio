import {
  ArrowRight,
  Compass,
  Layers,
  MessagesSquare,
  PenTool,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const REASONS = [
  {
    icon: Compass,
    title: 'Strategy before pixels',
    description:
      'We start with your goals, your audience, and what your website needs to do — then design around them.',
  },
  {
    icon: PenTool,
    title: 'Clean, purposeful design',
    description:
      'Every layout, colour, and word is chosen to make your business, book, or brand clear, credible, and easy to choose.',
  },
  {
    icon: Layers,
    title: 'Built to perform',
    description:
      'Fast, responsive websites with a clear path from first impression to enquiry, sign-up, or sale.',
  },
  {
    icon: MessagesSquare,
    title: 'Friendly collaboration',
    description:
      'Work directly with the studio. We communicate plainly, listen carefully, and keep you involved throughout.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest from the start',
    description:
      'No jargon, no pressure, and no inflated promises. We agree on scope, timeline, and quote before work begins.',
  },
]

export function WhyVortex() {
  return (
    <section className="section-light relative overflow-hidden bg-lavender py-24 text-ink lg:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionHeading
              eyebrow="Why Vortex"
              title={
                <>
                  Built for small businesses, authors, and growing brands —{' '}
                  <span className="serif-accent text-primary">
                    not a one-size-fits-all template.
                  </span>
                </>
              }
              description="Every project starts with listening. Our approach stays personal, strategic, and grounded in what your website actually needs."
            />

            <Reveal delay={0.18} className="mt-9">
              <div className="relative overflow-hidden rounded-[6px] bg-midnight p-6 text-white sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/30 blur-3xl"
                />
                <div className="relative">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-glow/15 text-glow">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em]">
                    Your website should work as hard as you do.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
                    Clean design, smart strategy, and friendly service — from the first conversation
                    to launch day.
                  </p>
                  <Link
                    to="/about"
                    className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-glow transition-colors hover:text-white"
                  >
                    More about the studio
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <ol className="border-t border-line">
              {REASONS.map((reason, index) => {
                const Icon = reason.icon
                return (
                  <Reveal key={reason.title} delay={index * 0.05}>
                    <li className="group flex gap-4 border-b border-line py-6 sm:gap-6 sm:py-7">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/15 bg-white text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-midnight">
                            {reason.title}
                          </h3>
                          <span
                            className="font-display text-xs font-medium text-primary/50"
                            aria-hidden="true"
                          >
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <p className="mt-2 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
                          {reason.description}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
