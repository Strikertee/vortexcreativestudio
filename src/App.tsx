import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { LoaderCircle } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { EASE_OUT } from '@/lib/motion'
import HomePage from '@/pages/HomePage'
import NotFoundPage from '@/pages/NotFoundPage'

// Home and the 404 page ship in the initial bundle; the remaining routes are
// split into their own chunks and loaded on demand.
const WebsiteDesignPage = lazy(() => import('@/pages/WebsiteDesignPage'))
const PortfolioPage = lazy(() => import('@/pages/PortfolioPage'))
const AboutPage = lazy(() => import('@/pages/AboutPage'))
const ContactPage = lazy(() => import('@/pages/ContactPage'))

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[72svh] items-center justify-center bg-midnight px-6 pt-24 text-sm text-white/55"
    >
      <LoaderCircle className="mr-2.5 h-4 w-4 animate-spin text-glow" aria-hidden="true" />
      Loading page…
    </div>
  )
}

export default function App() {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <Layout>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.26, ease: EASE_OUT }}
        >
          <Suspense fallback={<RouteFallback />}>
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/website-design" element={<WebsiteDesignPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}
