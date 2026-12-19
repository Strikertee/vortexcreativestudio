import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Handles scroll position on route changes, repeat navigation to the current
 * page, and smooth in-page anchor jumps.
 * Mounted once per page (the routed page view is keyed by pathname).
 */
export function PageShell({ children }: { children: ReactNode }) {
  const { pathname, hash, key } = useLocation()
  const shouldReduceMotion = useReducedMotion()
  const isFirstRun = useRef(true)

  useEffect(() => {
    const first = isFirstRun.current
    isFirstRun.current = false

    const behavior: ScrollBehavior = first || shouldReduceMotion ? 'instant' : 'smooth'

    const timer = window.setTimeout(() => {
      if (hash) {
        const id = decodeURIComponent(hash.slice(1))
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior, block: 'start' })
          return
        }
      }

      window.scrollTo({ top: 0, left: 0, behavior: first ? 'instant' : behavior })
    }, 80)

    return () => window.clearTimeout(timer)
  }, [pathname, hash, key, shouldReduceMotion])

  return <>{children}</>
}
