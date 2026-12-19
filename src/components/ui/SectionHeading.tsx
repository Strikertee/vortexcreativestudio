import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  /** Theme of the section behind the heading. */
  theme?: 'on-light' | 'on-dark'
  align?: 'left' | 'center'
  size?: 'lg' | 'md'
  as?: 'h2' | 'h3'
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'on-light',
  align = 'left',
  size = 'lg',
  as: Heading = 'h2',
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const isDark = theme === 'on-dark'

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <p
            className={cn(
              'eyebrow',
              align === 'center' && 'eyebrow-center',
              isDark ? 'text-glow' : 'text-primary',
            )}
          >
            {eyebrow}
          </p>
        </Reveal>
      )}

      <Reveal delay={0.06}>
        <Heading
          className={cn(
            size === 'lg' ? 'display-lg' : 'display-md',
            isDark ? 'text-white' : 'text-midnight',
            eyebrow ? 'mt-5' : undefined,
            titleClassName,
          )}
        >
          {title}
        </Heading>
      </Reveal>

      {description && (
        <Reveal delay={0.12}>
          <div
            className={cn(
              'lead mt-6 max-w-2xl',
              align === 'center' && 'mx-auto',
              isDark ? 'text-white/65' : 'text-ink-soft',
              descriptionClassName,
            )}
          >
            {description}
          </div>
        </Reveal>
      )}
    </div>
  )
}
