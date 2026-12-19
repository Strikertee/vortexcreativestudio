import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const STUDIO_VALUES = [
  { label: 'Clean design', detail: 'Clarity in every detail' },
  { label: 'Smart strategy', detail: 'Built around your goals' },
  { label: 'Friendly service', detail: 'Straightforward start to finish' },
]

export function IntroSection() {
  return (
    <section className="section-light relative overflow-hidden bg-lavender py-24 text-ink lg:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Heading and photograph */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The studio"
              title={
                <>
                  Good design gets attention.{' '}
                  <span className="serif-accent text-primary">
                    Thoughtful design earns trust.
                  </span>
                </>
              }
            />

            <Reveal delay={0.15} className="mt-10">
              <figure>
                <div className="relative overflow-hidden rounded-[4px]">
                  <img
                    src="/images/writing-desk-900.webp"
                    srcSet="/images/writing-desk-900.webp 900w, /images/writing-desk-1400.webp 1400w"
                    sizes="(min-width: 1024px) 430px, 100vw"
                    width={900}
                    height={675}
                    alt="Close-up of a fountain pen writing by hand on lined paper in warm light"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/25 via-transparent to-transparent" />
                </div>
                <figcaption className="mt-3.5 flex items-center justify-between gap-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft/75">
                  <span>Strategy first. Design follows.</span>
                  <span aria-hidden="true">01 / The studio</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* Studio approach */}
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <Reveal>
              <p className="max-w-xl font-serif text-[clamp(1.75rem,2.8vw,2.5rem)] italic leading-[1.24] tracking-[-0.015em] text-midnight">
                “A website should feel unmistakably yours — and work hard to bring the right people
                in.”
              </p>
            </Reveal>

            <div className="mt-9 max-w-xl space-y-5 text-[1.02rem] leading-[1.8] text-ink-soft">
              <Reveal delay={0.08}>
                <p>
                  Your website is often the first place someone meets your business, your book, or
                  your brand. In a few seconds, it needs to feel credible, clear, and unmistakably
                  yours.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <p>
                  Vortex Creative Studio is a creative web design studio. We combine clean design,
                  smart strategy, and friendly service to build fast, beautiful websites that work
                  as hard as you do.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="mt-10 grid max-w-xl grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-3">
                {STUDIO_VALUES.map((item) => (
                  <div key={item.label} className="bg-white/70 px-5 py-4">
                    <p className="font-display text-sm font-semibold tracking-[-0.01em] text-midnight">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <Link
                to="/about"
                className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-violet"
              >
                More about the studio
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
