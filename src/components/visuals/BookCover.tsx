import { cn } from '@/lib/utils'

export type BookCoverVariant = 'quiet' | 'salt' | 'season'

interface BookCoverProps {
  variant?: BookCoverVariant
  className?: string
}

/**
 * Fictional concept book covers drawn entirely in CSS so they stay sharp at
 * any size. All titles and author names are illustrative demo content.
 */
export function BookCover({ variant = 'quiet', className }: BookCoverProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'book-cover relative aspect-[2/3] w-full select-none overflow-hidden rounded-[3px] shadow-[0_28px_55px_-22px_rgba(0,0,0,0.72)] ring-1 ring-white/10',
        className,
      )}
    >
      {variant === 'quiet' && <QuietCover />}
      {variant === 'salt' && <SaltCover />}
      {variant === 'season' && <SeasonCover />}

      {/* Shared book spine and light falloff */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/40 via-black/10 to-transparent" />
      <span className="pointer-events-none absolute inset-y-0 left-[7%] w-px bg-white/25" />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10" />
    </div>
  )
}

function QuietCover() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#EFE6D8] p-[9cqw] text-[#221A2B]">
      <div className="absolute right-[8cqw] top-[15cqw] h-[31cqw] w-[31cqw] rounded-full border border-[#A07C4C]/45" />
      <div className="absolute right-[16cqw] top-[23cqw] h-[15cqw] w-[15cqw] rounded-full border border-[#A07C4C]/40" />
      <div className="absolute right-[22.5cqw] top-[29.5cqw] h-[2cqw] w-[2cqw] rounded-full bg-[#A07C4C]/60" />

      <p className="relative text-center text-[2.15cqw] font-semibold uppercase tracking-[0.34em] text-[#7C633F]">
        A Novel
      </p>

      <div className="relative">
        <p className="font-serif text-[15cqw] font-medium leading-[0.88] tracking-[-0.025em]">The Quiet</p>
        <p className="pl-[11cqw] font-serif text-[15cqw] font-medium italic leading-[0.95] tracking-[-0.025em]">
          Between
        </p>
      </div>

      <div className="relative flex items-center justify-between">
        <span className="text-[2.35cqw] font-semibold uppercase tracking-[0.3em]">E. Marsh</span>
        <span className="h-px w-[10cqw] bg-[#221A2B]/30" />
      </div>
    </div>
  )
}

function SaltCover() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#2B2370_0%,#11122F_48%,#070814_100%)] p-[9cqw] text-[#F3EEFF]">
      <svg
        viewBox="0 0 200 300"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full text-glow"
        aria-hidden="true"
      >
        <ellipse
          cx="100"
          cy="150"
          rx="92"
          ry="40"
          transform="rotate(-28 100 150)"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.38"
          strokeWidth="0.9"
        />
        <ellipse
          cx="100"
          cy="150"
          rx="78"
          ry="30"
          transform="rotate(34 100 150)"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
      </svg>

      <span className="absolute left-[17cqw] top-[23cqw] h-[1.2cqw] w-[1.2cqw] rounded-full bg-white/85" />
      <span className="absolute right-[16cqw] top-[28cqw] h-[0.9cqw] w-[0.9cqw] rounded-full bg-glow/90" />
      <span className="absolute right-[24cqw] top-[18cqw] h-[1.4cqw] w-[1.4cqw] rounded-full bg-white/60" />
      <span className="absolute left-[22cqw] bottom-[31cqw] h-[1cqw] w-[1cqw] rounded-full bg-glow/80" />

      <p className="relative text-center text-[2.1cqw] font-semibold uppercase tracking-[0.36em] text-glow">
        A Novel
      </p>

      <div className="relative text-center">
        <p className="font-serif text-[15.5cqw] leading-[0.9] tracking-[-0.02em]">Salt &amp;</p>
        <p className="font-serif text-[15.5cqw] italic leading-[0.98] tracking-[-0.02em]">Starlight</p>
      </div>

      <div className="relative text-center">
        <span className="text-[2.35cqw] font-semibold uppercase tracking-[0.32em] text-white/80">N. Vale</span>
      </div>
    </div>
  )
}

function SeasonCover() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#D97843] p-[9cqw] text-[#1D1421]">
      <div className="absolute -bottom-[24cqw] -right-[24cqw] h-[80cqw] w-[80cqw] rounded-full bg-[#F4E8D6]/90" />
      <div className="absolute right-[9cqw] top-[16cqw] h-[12cqw] w-[12cqw] rounded-full border border-[#1D1421]/20" />

      <p className="relative text-center text-[2.1cqw] font-semibold uppercase tracking-[0.34em] text-[#1D1421]/70">
        A Novel
      </p>

      <div className="relative">
        <p className="font-serif text-[14.2cqw] leading-[0.9] tracking-[-0.02em]">The</p>
        <p className="font-serif text-[14.2cqw] italic leading-[0.9] tracking-[-0.02em]">Longest</p>
        <p className="font-serif text-[14.2cqw] leading-[0.9] tracking-[-0.02em]">Season</p>
      </div>

      <div className="relative flex items-center justify-between">
        <span className="text-[2.35cqw] font-semibold uppercase tracking-[0.3em]">M. Ellison</span>
        <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#1D1421]" />
      </div>
    </div>
  )
}
