import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VortexRings } from '@/components/visuals/Decor'

const STEPS = [
  {
    number: '01',
    title: 'Tell us about your business, book, or idea.',
    description:
      'Share what you do, who you serve, and what you want your website to achieve. A rough idea is plenty to start.',
  },
  {
    number: '02',
    title: 'We listen, then recommend a clear plan.',
    description:
      'We talk through your options and propose a scope that fits your priorities — with a clear quote and timeline, and no pressure.',
  },
  {
    number: '03',
    title: 'We design, build, and refine together.',
    description:
      'You see the work as it takes shape, share feedback at clear checkpoints, and we polish every detail before launch.',
  },
]

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative scroll-mt-24 overflow-hidden bg-charcoal py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_12%_0%,rgba(112,0,240,0.2),transparent_68%),radial-gradient(45%_50%_at_92%_100%,rgba(57,0,168,0.22),transparent_72%)]"
      />
      <VortexRings className="pointer-events-none absolute -bottom-64 -left-56 h-[42rem] w-[42rem] text-glow opacity-30" />
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay" />

      <div className="container-page relative">
        <SectionHeading
          theme="on-dark"
          className="max-w-3xl"
          eyebrow="How it works"
          title={
            <>
              A clear path from first conversation{' '}
              <span className="serif-accent text-glow">to launch day.</span>
            </>
          }
          description="No confusing packages. No pressure. Just a straightforward process built around your goals."
        />

        <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3 lg:mt-20 lg:gap-x-12">
          {STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <div className="relative border-t border-white/12 pt-8">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-glow shadow-[0_0_0_5px_rgba(185,138,255,0.14)]"
                />
                <span className="font-serif text-[2.4rem] italic leading-none text-glow/80">
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-xl font-medium leading-snug tracking-[-0.015em] text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-white/55">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button to="/contact" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
              Start a conversation
            </Button>
            <p className="text-sm text-white/45">
              Tell us what you have in mind — we’ll help you find the next step.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
