import { ArrowUp, ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { NAV_ITEMS, SERVICE_LINKS, SITE } from '@/data/site'

function FooterLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      className="text-sm text-white/55 transition-colors duration-200 hover:text-white"
    >
      {children}
    </Link>
  )
}

const COPYRIGHT_YEAR = new Date().getFullYear()

export function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-midnight">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[130px]"
      />

      <div className="container-page relative z-10 grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-4">
          <Logo markClassName="h-12 w-12" />

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
            A creative web design studio building fast, beautiful websites for small businesses,
            authors, and growing brands.
          </p>
          <p className="mt-3 max-w-sm font-serif text-[1.05rem] italic leading-snug text-glow/90">
            {SITE.tagline}
          </p>

          <ul className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/40">
            {SERVICE_LINKS.map((item, index) => (
              <li key={item.to} className="flex items-center gap-2.5">
                {index > 0 && (
                  <span className="h-1 w-1 rounded-full bg-glow/70" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer navigation" className="lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
            Explore
          </p>
          <ul className="mt-5 space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <FooterLink to={item.to}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
            Services
          </p>
          <ul className="mt-5 space-y-3">
            {SERVICE_LINKS.map((item) => (
              <li key={item.to}>
                <FooterLink to={item.to}>{item.label}</FooterLink>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[15rem] text-xs leading-relaxed text-white/35">
            Clean design, smart strategy, and friendly service for websites that work as hard as
            you do.
          </p>
        </nav>

        <div className="lg:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/40">
            Contact
          </p>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="group inline-flex items-start gap-2.5 text-white/60 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-glow" aria-hidden="true" />
                <span className="break-all">{SITE.email}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-white/60 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-glow" aria-hidden="true" />
                <span>{SITE.whatsappDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2.5 text-white/60 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-glow" aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
            </li>
          </ul>

          <Button
            to="/contact"
            size="sm"
            variant="outline-light"
            className="mt-6"
            icon={<ArrowUpRight className="h-4 w-4" />}
          >
            Start a Project
          </Button>
        </div>
      </div>

      <div className="container-page relative z-10" aria-hidden="true">
        <p className="text-outline select-none whitespace-nowrap text-center font-display text-[clamp(4.5rem,17vw,13.5rem)] font-bold leading-[0.78] tracking-[-0.055em] lg:text-left">
          VORTEX
        </p>
      </div>

      <div className="container-page relative z-10 border-t border-white/10 pb-8 pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            © {COPYRIGHT_YEAR} {SITE.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex w-fit items-center gap-2 text-xs font-medium text-white/50 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 max-w-4xl text-[11px] leading-relaxed text-white/30">
          <p>
            Concept projects shown on this site are original illustrative demonstrations, not
            client engagements. No client names, testimonials, statistics, or performance results
            are represented.
          </p>
        </div>
      </div>
    </footer>
  )
}
