import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { PageShell } from '@/components/ui/PageShell'
import { Seo } from '@/components/ui/Seo'
import { VortexRings } from '@/components/visuals/Decor'
import { SITE } from '@/data/site'

export default function NotFoundPage() {
  return (
    <PageShell>
      <Seo
        title="Page Not Found (404) | Vortex Creative Studio"
        description="The page you are looking for could not be found. Return to Vortex Creative Studio or explore our website design services."
        path="/404"
        noindex
      />

      <section className="relative flex min-h-[82svh] items-center overflow-hidden bg-midnight pb-24 pt-36 lg:pb-28 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_65%_at_82%_25%,rgba(112,0,240,0.24),transparent_66%),radial-gradient(45%_55%_at_4%_100%,rgba(57,0,168,0.22),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black,transparent_76%)]"
        />
        <div
          aria-hidden="true"
          className="bg-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
        />

        <div className="container-page relative">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow text-glow">404 — Page not found</p>
              <h1 className="display-hero mt-6 text-white">
                This page seems to be{' '}
                <span className="serif-accent block text-glow">missing.</span>
              </h1>
              <p className="lead mt-7 max-w-xl text-white/65">
                The page you are looking for may have moved, or the link may be incomplete. Let’s
                get you back to a page that exists.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button to="/" size="lg" icon={<ArrowLeft className="h-4 w-4" />} iconPosition="left">
                  Back to Home
                </Button>
                <Button
                  to="/portfolio"
                  size="lg"
                  variant="outline-light"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Browse concept work
                </Button>
              </div>

              <p className="mt-7 text-sm text-white/45">
                Need help?{' '}
                <Link
                  to="/contact"
                  className="link-editorial font-medium text-white/80 hover:text-white"
                >
                  Contact the studio
                </Link>{' '}
                and tell us what you were looking for, or email{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="link-editorial font-medium text-white/80 hover:text-white"
                >
                  {SITE.email}
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-square w-full max-w-[380px]">
                <VortexRings className="absolute inset-0 h-full w-full text-glow/75" />
                <p
                  aria-hidden="true"
                  className="text-outline-strong absolute inset-0 flex select-none items-center justify-center font-display text-[clamp(7rem,17vw,11.5rem)] font-bold leading-none tracking-[-0.06em]"
                >
                  404
                </p>
                <p className="absolute bottom-[8%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-midnight/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
                  Lost in the vortex?
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
