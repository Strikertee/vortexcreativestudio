import { Link } from 'react-router-dom'
import { SITE } from '@/data/site'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  markClassName?: string
  tone?: 'dark' | 'light'
  /** Renders the circular brand mark without the wordmark. */
  markOnly?: boolean
}

/**
 * Uses the approved Vortex Creative Studio logo artwork in public/logo/.
 * To swap in final brand files, replace that image (keep the file name) or
 * update SITE.logo in src/data/site.ts.
 */
export function Logo({ className, markClassName, tone = 'dark', markOnly = false }: LogoProps) {
  const isLight = tone === 'light'

  return (
    <Link
      to="/"
      aria-label={`${SITE.name} — home`}
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <span
        className={cn(
          'relative block h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 transition-shadow duration-300',
          isLight ? 'ring-midnight/15' : 'ring-white/20 group-hover:ring-glow/50',
          markClassName,
        )}
      >
        <img
          src={SITE.logo}
          alt=""
          width={320}
          height={320}
          className="h-full w-full scale-[1.03] object-cover"
        />
      </span>

      {!markOnly && (
        <span className="flex flex-col leading-none" aria-hidden="true">
          <span
            className={cn(
              'font-display text-[1.05rem] font-bold leading-none tracking-[0.24em]',
              isLight ? 'text-midnight' : 'text-white',
            )}
          >
            VORTEX
          </span>
          <span
            className={cn(
              'mt-1.5 text-[0.5rem] font-semibold uppercase leading-none tracking-[0.31em]',
              isLight ? 'text-primary' : 'text-glow',
            )}
          >
            Creative Studio
          </span>
        </span>
      )}
    </Link>
  )
}
