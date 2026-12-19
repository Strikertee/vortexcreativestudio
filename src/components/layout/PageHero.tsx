import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { VortexRings } from '@/components/visuals/Decor'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  actions?: ReactNode
  meta?: ReactNode
  visual?: ReactNode
  visualClassName?: string
  contentClassName?: string
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  meta,
  visual,
  visualClassName,
  contentClassName,
}: PageHeroProps) {
  const shouldReduceMotion = useReducedMotion()

  const entrance = (delay: number) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.68,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE_OUT,
    },
  })

  return (
    <section className="relative overflow-hidden bg-midnight pb-20 pt-32 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40">
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_86%_8%,rgba(112,0,240,0.24),transparent_64%),radial-gradient(45%_55%_at_4%_100%,rgba(57,0,168,0.22),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
      />
      <VortexRings
        className={cn(
          'absolute -right-40 -top-24 h-[34rem] w-[34rem] text-glow opacity-70 sm:-right-28 lg:right-[-8rem] lg:h-[44rem] lg:w-[44rem]',
          !visual && 'opacity-40',
        )}
      />
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay"
      />

      <div className="container-page relative">
        <div
          className={cn(
            'grid items-center gap-12 lg:gap-10',
            visual ? 'lg:grid-cols-12' : undefined,
          )}
        >
          <div className={cn(visual ? 'lg:col-span-6' : 'max-w-4xl', contentClassName)}>
            <motion.p {...entrance(0)} className="eyebrow text-glow">
              {eyebrow}
            </motion.p>

            <motion.h1 {...entrance(0.08)} className="display-xl mt-6 text-white">
              {title}
            </motion.h1>

            <motion.div {...entrance(0.16)} className="lead mt-6 max-w-xl text-white/65">
              {description}
            </motion.div>

            {actions && (
              <motion.div {...entrance(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
                {actions}
              </motion.div>
            )}

            {meta && (
              <motion.div {...entrance(0.32)} className="mt-8">
                {meta}
              </motion.div>
            )}
          </div>

          {visual && (
            <motion.div {...entrance(0.22)} className={cn('lg:col-span-6', visualClassName)}>
              {visual}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
