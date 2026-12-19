import { useId } from 'react'
import { cn } from '@/lib/utils'

/** Orbital linework inspired by the circular vortex in the brand mark. */
export function VortexRings({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <circle cx="300" cy="300" r="270" stroke="currentColor" strokeOpacity="0.18" />
      <circle cx="300" cy="300" r="212" stroke="currentColor" strokeOpacity="0.1" />
      <ellipse
        cx="300"
        cy="300"
        rx="292"
        ry="116"
        transform="rotate(-24 300 300)"
        stroke="currentColor"
        strokeOpacity="0.24"
      />
      <ellipse
        cx="300"
        cy="300"
        rx="250"
        ry="86"
        transform="rotate(38 300 300)"
        stroke="currentColor"
        strokeOpacity="0.12"
      />
      <circle cx="497" cy="184" r="5" fill="currentColor" fillOpacity="0.7" />
      <circle cx="118" cy="404" r="3" fill="currentColor" fillOpacity="0.45" />
    </svg>
  )
}

interface SealBadgeProps {
  className?: string
  tone?: 'dark' | 'light'
}

/** Circular studio seal with the brand promise running around the edge. */
export function SealBadge({ className, tone = 'dark' }: SealBadgeProps) {
  const rawId = useId().replace(/:/g, '')
  const pathId = `seal-path-${rawId}`
  const isLight = tone === 'light'

  return (
    <svg
      viewBox="0 0 140 140"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <circle
        cx="70"
        cy="70"
        r="66"
        fill={isLight ? 'rgba(255,255,255,0.86)' : 'rgba(9,7,17,0.72)'}
        stroke={isLight ? 'rgba(9,7,17,0.12)' : 'rgba(185,138,255,0.35)'}
        strokeWidth="1"
      />
      <circle
        cx="70"
        cy="70"
        r="55"
        fill="none"
        stroke={isLight ? 'rgba(9,7,17,0.12)' : 'rgba(255,255,255,0.12)'}
        strokeWidth="1"
        strokeDasharray="2 5"
      />
      <defs>
        <path id={pathId} d="M70,70 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <text
        fill={isLight ? '#17131F' : '#FFFFFF'}
        fontSize="8.1"
        fontWeight="600"
        letterSpacing="2.05"
        fontFamily="'Inter Variable', sans-serif"
        opacity="0.82"
      >
        <textPath href={`#${pathId}`} startOffset="0%">
          VORTEX CREATIVE STUDIO · WEB DESIGN ·
        </textPath>
      </text>
      <path
        d="M58 56 L70 86 L82 56"
        fill="none"
        stroke={isLight ? '#7000F0' : '#B98AFF'}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="96" cy="58" r="3" fill={isLight ? '#7000F0' : '#B98AFF'} />
    </svg>
  )
}
