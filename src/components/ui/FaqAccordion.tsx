import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import type { FaqItem } from '@/data/site'
import { EASE_OUT } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface FaqAccordionProps {
  items: FaqItem[]
  theme?: 'on-light' | 'on-dark'
  className?: string
  /** Index of the item expanded on first render. */
  defaultOpen?: number | null
}

export function FaqAccordion({
  items,
  theme = 'on-light',
  className,
  defaultOpen = 0,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen)
  const baseId = useId()
  const shouldReduceMotion = useReducedMotion()
  const isDark = theme === 'on-dark'

  return (
    <div className={cn('border-t', isDark ? 'border-white/12' : 'border-line', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={item.question} className={cn('border-b', isDark ? 'border-white/12' : 'border-line')}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="group flex w-full items-start justify-between gap-5 py-5 text-left sm:gap-8 sm:py-6"
              >
                <span
                  className={cn(
                    'font-display text-[1.02rem] font-medium leading-snug tracking-[-0.01em] transition-colors duration-200 sm:text-[1.14rem]',
                    isDark
                      ? isOpen
                        ? 'text-glow'
                        : 'text-white group-hover:text-glow'
                      : isOpen
                        ? 'text-primary'
                        : 'text-midnight group-hover:text-primary',
                  )}
                >
                  {item.question}
                </span>

                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200',
                    isDark
                      ? isOpen
                        ? 'border-glow/60 bg-glow/15 text-glow'
                        : 'border-white/15 text-white/70 group-hover:border-glow/50 group-hover:text-glow'
                      : isOpen
                        ? 'border-primary/40 bg-primary/10 text-primary'
                        : 'border-midnight/15 text-midnight/70 group-hover:border-primary/40 group-hover:text-primary',
                  )}
                >
                  <Plus
                    className={cn(
                      'h-4 w-4 transition-transform duration-300',
                      isOpen && 'rotate-45',
                    )}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.32, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      'max-w-3xl pb-6 pr-8 text-[0.95rem] leading-relaxed sm:pr-14',
                      isDark ? 'text-white/60' : 'text-ink-soft',
                    )}
                  >
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
