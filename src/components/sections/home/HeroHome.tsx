import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { SealBadge, VortexRings } from '@/components/visuals/Decor'
import {
  BrandPhoneMockup,
  BrandSiteMockup,
  BrowserFrame,
  PhoneFrame,
} from '@/components/visuals/Mockups'
import { SERVICE_LINKS, SITE } from '@/data/site'
import { EASE_OUT } from '@/lib/motion'

export function HeroHome() {
  const shouldReduceMotion = useReducedMotion()

  const entrance = (delay: number, y = 26) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.75,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE_OUT,
    },
  })

  return (
    <section className="relative overflow-hidden bg-midnight pb-20 pt-28 sm:pt-32 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-20 lg:pt-32">
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_66%_at_82%_34%,rgba(112,0,240,0.3),transparent_66%),radial-gradient(42%_50%_at_6%_92%,rgba(57,0,168,0.24),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_60%_35%,black,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.p {...entrance(0, 16)} className="eyebrow text-glow">
              {SITE.tagline}
            </motion.p>

            <motion.h1 {...entrance(0.08)} className="display-hero mt-6 text-white">
              <span className="block">Websites that</span>
              <span className="block">
                attract<span className="text-glow">.</span>
              </span>
              <span className="serif-accent block pb-[0.06em] font-medium text-glow">
                And convert.
              </span>
            </motion.h1>

            <motion.p {...entrance(0.16)} className="lead mt-7 max-w-xl text-white/65">
              We design fast, beautiful websites that pull visitors in and turn them into
              customers, readers, and fans. Perfect for small businesses, authors, and growing
              brands.
            </motion.p>

            <motion.ul
              {...entrance(0.2, 18)}
              aria-label="What we do"
              className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2.5"
            >
              {SERVICE_LINKS.map((item, index) => (
                <li key={item.to} className="flex items-center gap-3">
                  {index > 0 && (
                    <span aria-hidden="true" className="hidden text-sm text-white/25 sm:inline">
                      |
                    </span>
                  )}
                  <Link
                    to={item.to}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/75 transition-colors duration-200 hover:border-glow/40 hover:text-white sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-sm sm:hover:text-glow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </motion.ul>

            <motion.div
              {...entrance(0.26)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button
                to="/contact"
                size="lg"
                className="w-full sm:w-auto"
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                Start a Project
              </Button>
              <Button
                to="/#services"
                size="lg"
                variant="outline-light"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Our Services
              </Button>
            </motion.div>
          </div>

          {/* Website design visual composition */}
          <motion.div {...entrance(0.18, 34)} className="lg:col-span-6">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[500px] lg:max-w-[560px]">
              <VortexRings className="absolute -inset-x-[18%] -top-[12%] h-auto w-[136%] max-w-none text-glow/80" />

              {/* Arched atmosphere photograph */}
              <div className="absolute bottom-[7%] left-[10%] right-[8%] top-[3%] overflow-hidden rounded-t-[999px] rounded-b-[10px] border border-white/12 bg-charcoal shadow-[0_55px_110px_-42px_rgba(0,0,0,0.95)]">
                <img
                  src="/images/hero-library-800.webp"
                  srcSet="/images/hero-library-800.webp 800w, /images/hero-library-1400.webp 1400w"
                  sizes="(min-width: 1280px) 460px, (min-width: 1024px) 420px, (min-width: 640px) 460px, 80vw"
                  width={800}
                  height={1000}
                  alt="Curved library shelves filled with colourful books, lit by warm light and washed in violet"
                  className="h-full w-full object-cover object-center opacity-90 saturate-[0.82]"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,7,17,0.96)_0%,rgba(9,7,17,0.28)_42%,rgba(57,0,168,0.24)_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_12%,rgba(185,138,255,0.2),transparent_72%)]" />
              </div>

              {/* Small editorial seal */}
              <SealBadge className="absolute right-[2%] top-[2%] z-30 w-[24%] max-w-[122px]" />

              {/* Audience chip (hidden on very small screens so it never collides with the seal) */}
              <div className="absolute left-[7%] top-[9%] z-10 hidden items-center gap-2 rounded-full border border-white/15 bg-midnight/60 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white/80 backdrop-blur-md sm:inline-flex sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-glow" aria-hidden="true" />
                For small businesses, authors &amp; brands
              </div>

              {/* Floating mobile website concept */}
              <motion.div
                className="absolute bottom-[3%] left-[1%] z-20 w-[23%] max-w-[132px] -rotate-[5deg]"
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 7.5, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                <span className="absolute -top-3 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-midnight shadow-md">
                  Mobile view
                </span>
                <PhoneFrame>
                  <BrandPhoneMockup />
                </PhoneFrame>
              </motion.div>

              {/* Floating desktop website concept */}
              <motion.div
                className="absolute bottom-[1%] right-0 z-10 w-[62%] max-w-[330px] rotate-[2deg]"
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }
                }
              >
                <span className="absolute -top-3 left-3 z-30 rounded-full bg-white px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-midnight shadow-md">
                  Website concept
                </span>
                <BrowserFrame url="alder-and-stone.example" tone="light">
                  <BrandSiteMockup />
                </BrowserFrame>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
