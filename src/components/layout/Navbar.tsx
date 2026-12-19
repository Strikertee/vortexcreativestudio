import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail, Menu, MessageCircle, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'
import { NAV_ITEMS, SITE } from '@/data/site'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock page scroll, support Escape, and close on browser navigation while
  // the mobile menu is open. Links also close the menu when clicked.
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onPopState = () => setOpen(false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('popstate', onPopState)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('popstate', onPopState)
    }
  }, [open])

  // Close the menu if the viewport grows into desktop navigation.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-[background-color,border-color] duration-300',
          scrolled || open
            ? 'border-white/10 bg-midnight/95'
            : 'border-white/[0.06] bg-midnight/70',
        )}
      >
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 lg:h-20 lg:gap-6">
          <Logo className="shrink-0" />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'relative block py-2 text-[0.8rem] font-medium tracking-[0.005em] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-glow after:transition-transform after:duration-300 xl:text-[0.84rem]',
                        isActive
                          ? 'text-white after:scale-x-100'
                          : 'text-white/60 after:scale-x-0 hover:text-white hover:after:scale-x-100',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden sm:inline-flex">
              <Button to="/contact" size="sm" icon={<ArrowUpRight className="h-4 w-4" />}>
                Start a Project
              </Button>
            </span>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/[0.06] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-midnight px-5 pb-10 pt-24 sm:px-8 lg:hidden"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-primary/25 blur-[110px]"
            />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

            <nav aria-label="Mobile" className="relative flex flex-1 flex-col">
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {NAV_ITEMS.map((item, index) => (
                  <motion.li
                    key={item.to}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : 0.04 * index + 0.04,
                      duration: 0.35,
                      ease: EASE_OUT,
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between py-4 font-display text-[1.55rem] font-medium tracking-[-0.02em] transition-colors sm:text-[1.75rem]',
                          isActive ? 'text-glow' : 'text-white/85 hover:text-white',
                        )
                      }
                    >
                      {item.label}
                      <span
                        className="font-sans text-[11px] font-medium tracking-[0.2em] text-white/35"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                className="mt-8 space-y-3"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: shouldReduceMotion ? 0 : 0.3, duration: 0.35, ease: EASE_OUT }}
              >
                <Button
                  to="/contact"
                  size="lg"
                  className="w-full"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                  onClick={() => setOpen(false)}
                >
                  Start a Project
                </Button>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`mailto:${SITE.email}`}
                    onClick={() => setOpen(false)}
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email us
                  </a>
                  <a
                    href={SITE.whatsappBaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>

                <p className="pt-2 text-center text-xs text-white/40">
                  {SITE.email}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
