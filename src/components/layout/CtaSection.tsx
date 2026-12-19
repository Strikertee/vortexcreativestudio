import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { VortexRings } from '@/components/visuals/Decor'
import { SITE } from '@/data/site'

interface CtaSectionProps {
  eyebrow: string
  title: ReactNode
  description: string
  primaryLabel: string
  primaryTo: string
  showWhatsApp?: boolean
}

/**
 * Shared conversion band used at the bottom of the main pages. The deep
 * violet gradient is one of the few gradients used across the site, giving
 * every page a consistent closing moment.
 */
export function CtaSection({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryTo,
  showWhatsApp = true,
}: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(122deg,#16052F_0%,#2C0085_36%,#5E0BC9_68%,#22006A_100%)]">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
      />
      <VortexRings className="pointer-events-none absolute -left-44 -top-48 h-[36rem] w-[36rem] text-white/50 sm:-left-32" />
      <VortexRings className="pointer-events-none absolute -bottom-56 -right-48 h-[40rem] w-[40rem] text-white/40 sm:-right-36" />

      <div className="container-page relative py-24 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow eyebrow-center justify-center text-white/75">{eyebrow}</p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="display-xl mt-5 text-white">{title}</h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="lead mx-auto mt-6 max-w-2xl text-white/75">{description}</p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                to={primaryTo}
                size="lg"
                variant="light"
                className="w-full sm:w-auto"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                {primaryLabel}
              </Button>

              {showWhatsApp && (
                <Button
                  href={SITE.whatsappBaseUrl}
                  external
                  size="lg"
                  variant="outline-light"
                  className="w-full border-white/30 sm:w-auto"
                  icon={<MessageCircle className="h-4 w-4" />}
                  iconPosition="left"
                >
                  Chat on WhatsApp
                </Button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-7 inline-flex items-center gap-2 text-sm text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {SITE.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
