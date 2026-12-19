import { Lock } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { BookCover } from './BookCover'

/* -------------------------------------------------------------------------- */
/*  Browser + phone chrome                                                    */
/* -------------------------------------------------------------------------- */

interface BrowserFrameProps {
  url: string
  tone?: 'light' | 'dark'
  className?: string
  children: ReactNode
}

export function BrowserFrame({ url, tone = 'light', className, children }: BrowserFrameProps) {
  const isDark = tone === 'dark'

  return (
    <div
      aria-hidden="true"
      className={cn(
        'overflow-hidden rounded-[14px] border shadow-[0_36px_70px_-28px_rgba(0,0,0,0.65)]',
        isDark ? 'border-white/10 bg-[#120E1B]' : 'border-black/10 bg-[#F2EDE5]',
        className,
      )}
    >
      <div
        className={cn(
          'flex items-center gap-1.5 border-b px-3 py-2 sm:px-4 sm:py-2.5',
          isDark ? 'border-white/10 bg-[#0D0A14]' : 'border-black/10 bg-[#E8E1D7]',
        )}
      >
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#E07A6E]" />
          <span className="h-2 w-2 rounded-full bg-[#E2B56C]" />
          <span className="h-2 w-2 rounded-full bg-[#7CC58B]" />
        </div>

        <div
          className={cn(
            'mx-auto flex min-w-0 max-w-[62%] items-center gap-1 rounded-full px-3 py-1 text-[9px] font-medium tracking-wide sm:text-[10px]',
            isDark ? 'bg-white/[0.06] text-white/45' : 'bg-black/[0.055] text-black/45',
          )}
        >
          <Lock className="h-2.5 w-2.5 shrink-0" />
          <span className="truncate">{url}</span>
        </div>

        <div className="w-8 shrink-0" />
      </div>

      <div className="site-mock relative">{children}</div>
    </div>
  )
}

interface PhoneFrameProps {
  className?: string
  children: ReactNode
}

export function PhoneFrame({ className, children }: PhoneFrameProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'site-mock rounded-[2.1rem] border border-white/15 bg-[#08060E] p-1.5 shadow-[0_42px_75px_-25px_rgba(0,0,0,0.85)] sm:rounded-[2.5rem]',
        className,
      )}
    >
      <div className="relative overflow-hidden rounded-[1.7rem] bg-midnight sm:rounded-[2.05rem]">
        <div className="absolute left-1/2 top-[2.3cqw] z-30 h-[4.6cqw] w-[27cqw] -translate-x-1/2 rounded-full bg-black/95" />
        {children}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Author website mockups                                                    */
/* -------------------------------------------------------------------------- */

interface AuthorSiteMockupProps {
  theme?: 'light' | 'dark'
  className?: string
}

export function AuthorSiteMockup({ theme = 'light', className }: AuthorSiteMockupProps) {
  const isDark = theme === 'dark'

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden',
        isDark ? 'bg-[#0B0912] text-white' : 'bg-[#F4EFE7] text-[#1E1826]',
        className,
      )}
    >
      <div
        className={cn(
          'absolute -right-[10cqw] -top-[17cqw] h-[46cqw] w-[46cqw] rounded-full blur-[3cqw]',
          isDark ? 'bg-primary/30' : 'bg-[#D8B58C]/40',
        )}
      />

      {/* Mini navigation */}
      <div className="relative flex items-center justify-between px-[5cqw] py-[3cqw]">
        <span className="font-serif text-[2.7cqw] font-semibold tracking-[0.04em]">E. Marsh</span>
        <div
          className={cn(
            'flex items-center gap-[2.4cqw] text-[1.4cqw] font-medium uppercase tracking-[0.16em]',
            isDark ? 'text-white/60' : 'text-[#1E1826]/60',
          )}
        >
          <span>Books</span>
          <span>About</span>
          <span>Journal</span>
          <span>Contact</span>
        </div>
        <span
          className={cn(
            'rounded-full px-[2.2cqw] py-[0.9cqw] text-[1.3cqw] font-semibold',
            isDark ? 'bg-white text-midnight' : 'bg-[#1E1826] text-white',
          )}
        >
          Newsletter
        </span>
      </div>

      {/* Hero */}
      <div className="relative grid grid-cols-12 items-center gap-x-[2cqw] px-[5cqw] pt-[1.5cqw]">
        <div className="col-span-7">
          <p
            className={cn(
              'text-[1.35cqw] font-semibold uppercase tracking-[0.24em]',
              isDark ? 'text-glow' : 'text-[#8C5B2E]',
            )}
          >
            Novelist &amp; essayist
          </p>
          <p className="mt-[2cqw] font-serif text-[5.4cqw] font-medium leading-[0.98] tracking-[-0.015em]">
            Stories for the <span className="italic">quiet hours.</span>
          </p>
          <p
            className={cn(
              'mt-[2.2cqw] max-w-[31cqw] text-[1.55cqw] leading-[1.65]',
              isDark ? 'text-white/55' : 'text-[#514859]',
            )}
          >
            Novels and essays about memory, landscape, and the lives we almost chose.
          </p>
          <div className="mt-[2.8cqw] flex items-center gap-[2.4cqw]">
            <span
              className={cn(
                'rounded-full px-[2.6cqw] py-[1.2cqw] text-[1.4cqw] font-semibold',
                isDark ? 'bg-glow text-midnight' : 'bg-[#1E1826] text-white',
              )}
            >
              Explore the books
            </span>
            <span
              className={cn(
                'text-[1.4cqw] underline decoration-1 underline-offset-[0.6cqw]',
                isDark ? 'text-white/70' : 'text-[#514859]',
              )}
            >
              Read the latest
            </span>
          </div>
        </div>

        <div className="relative col-span-5 h-[39cqw]">
          <div
            className={cn(
              'absolute left-1/2 top-1/2 h-[31cqw] w-[31cqw] -translate-x-1/2 -translate-y-1/2 rounded-full',
              isDark ? 'bg-primary/40' : 'bg-[#DDBB93]/65',
            )}
          />
          <div className="absolute left-[4cqw] top-[2.5cqw] w-[19cqw] -rotate-[9deg]">
            <BookCover variant={isDark ? 'salt' : 'season'} />
          </div>
          <div className="absolute right-[2cqw] top-[6cqw] w-[21cqw] rotate-[6deg]">
            <BookCover variant={isDark ? 'season' : 'quiet'} />
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div
        className={cn(
          'absolute inset-x-[5cqw] bottom-[3cqw] flex items-center justify-between border-t pt-[2cqw] text-[1.3cqw] uppercase tracking-[0.2em]',
          isDark ? 'border-white/10 text-white/45' : 'border-[#1E1826]/12 text-[#1E1826]/50',
        )}
      >
        <span>New novel · Coming soon</span>
        <span className="flex items-center gap-[1cqw]">
          Scroll to explore <span aria-hidden="true">↓</span>
        </span>
      </div>
    </div>
  )
}

/** Compact phone version of the author website concept. */
export function SitePhoneMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[9/17] w-full overflow-hidden bg-[#0B0912] px-[8cqw] pb-[6cqw] pt-[16cqw] text-white"
    >
      <div className="absolute -right-[10cqw] top-[10cqw] h-[46cqw] w-[46cqw] rounded-full bg-primary/35 blur-[5cqw]" />

      <div className="relative flex items-center justify-between">
        <span className="font-serif text-[6cqw] font-semibold">E. Marsh</span>
        <span className="flex flex-col gap-[1.4cqw]">
          <span className="h-[0.8cqw] w-[7cqw] rounded-full bg-white/75" />
          <span className="h-[0.8cqw] w-[5cqw] rounded-full bg-white/75" />
        </span>
      </div>

      <div className="relative mt-[7cqw]">
        <p className="text-[2.5cqw] font-semibold uppercase tracking-[0.24em] text-glow">
          Novelist &amp; essayist
        </p>
        <p className="mt-[3.6cqw] font-serif text-[10.2cqw] font-medium leading-[0.98] tracking-[-0.015em]">
          Stories for the <span className="italic">quiet hours.</span>
        </p>
        <p className="mt-[3.6cqw] text-[3.2cqw] leading-[1.6] text-white/55">
          Novels and essays about memory, landscape, and the lives we almost chose.
        </p>
        <span className="mt-[4.4cqw] inline-block rounded-full bg-glow px-[5.5cqw] py-[2.9cqw] text-[3cqw] font-semibold text-midnight">
          Explore the books
        </span>
      </div>

      <div className="absolute bottom-[3.5cqw] left-1/2 w-[41cqw] -translate-x-1/2 rotate-[3deg]">
        <BookCover variant="quiet" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Small business / growing brand website mockups                            */
/* -------------------------------------------------------------------------- */

/**
 * Fictional small-business website concept ("Alder & Stone", an interior
 * studio) drawn in CSS so it stays crisp at any size. All names and details
 * are illustrative demo content, not a real client.
 */
export function BrandSiteMockup({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden bg-[#F2EDE4] text-[#1D2A22]',
        className,
      )}
    >
      <div className="absolute -right-[10cqw] -top-[18cqw] h-[52cqw] w-[52cqw] rounded-full bg-[#D9C9B4]/75 blur-[3cqw]" />
      <div className="absolute -bottom-[22cqw] -left-[8cqw] h-[40cqw] w-[40cqw] rounded-full bg-[#C9D2C2]/70 blur-[3cqw]" />

      {/* Mini navigation */}
      <div className="relative flex items-center justify-between px-[5cqw] py-[3cqw]">
        <span className="font-serif text-[2.8cqw] font-semibold tracking-[-0.01em]">
          Alder &amp; Stone
        </span>
        <div className="flex items-center gap-[2.4cqw] text-[1.3cqw] font-semibold uppercase tracking-[0.16em] text-[#1D2A22]/60">
          <span>Studio</span>
          <span>Services</span>
          <span>Journal</span>
        </div>
        <span className="rounded-full bg-[#1D2A22] px-[2.3cqw] py-[0.95cqw] text-[1.25cqw] font-semibold text-[#F7F3EC]">
          Start a project
        </span>
      </div>

      {/* Hero */}
      <div className="relative grid grid-cols-12 items-center gap-x-[2.5cqw] px-[5cqw] pt-[1.2cqw]">
        <div className="col-span-7">
          <p className="text-[1.3cqw] font-semibold uppercase tracking-[0.24em] text-[#A85A34]">
            Interior studio · Concept website
          </p>
          <p className="mt-[2cqw] font-serif text-[5.7cqw] font-medium leading-[0.98] tracking-[-0.02em]">
            Spaces with a quiet <span className="italic">sense of calm.</span>
          </p>
          <p className="mt-[2.2cqw] max-w-[35cqw] text-[1.55cqw] leading-[1.62] text-[#4E5D52]">
            Thoughtful interiors for homes and small businesses — considered, practical, and made
            for everyday living.
          </p>
          <div className="mt-[2.8cqw] flex items-center gap-[1.6cqw]">
            <span className="rounded-full bg-[#A85A34] px-[2.5cqw] py-[1.15cqw] text-[1.35cqw] font-semibold text-white">
              Start a project
            </span>
            <span className="text-[1.35cqw] font-semibold text-[#1D2A22]/70 underline decoration-[#1D2A22]/30 underline-offset-[0.5cqw]">
              View our work
            </span>
          </div>
        </div>

        {/* Abstract interior vignette */}
        <div className="relative col-span-5 h-[41cqw]">
          <div className="absolute right-[2cqw] top-[1cqw] h-[38cqw] w-[28cqw] overflow-hidden rounded-t-[14cqw] rounded-b-[1.6cqw] bg-[#DCCDB9] shadow-[0_2cqw_4cqw_-2cqw_rgba(29,42,34,0.35)]">
            <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[#B7C1B0]" />
            <div className="absolute bottom-[23%] left-1/2 h-[17cqw] w-[8cqw] -translate-x-1/2 rounded-t-full bg-[#A85A34]/85" />
            <div className="absolute left-[3cqw] top-[5cqw] h-[8cqw] w-[8cqw] rounded-full border border-[#1D2A22]/15" />
            <div className="absolute bottom-[10%] right-[2.4cqw] h-[9cqw] w-[7cqw] rounded-[1cqw] bg-[#F7F3EC]/80" />
          </div>
          <div className="absolute bottom-[2.5cqw] left-0 w-[15cqw] -rotate-[4deg] rounded-[1.4cqw] border border-[#1D2A22]/10 bg-[#F7F3EC] p-[1.7cqw] shadow-[0_2cqw_4cqw_-2.4cqw_rgba(29,42,34,0.45)]">
            <div className="h-[1.2cqw] w-[7.5cqw] rounded-full bg-[#A85A34]/70" />
            <div className="mt-[1.1cqw] h-[0.9cqw] w-[10cqw] rounded-full bg-[#1D2A22]/25" />
            <div className="mt-[0.8cqw] h-[0.9cqw] w-[7cqw] rounded-full bg-[#1D2A22]/15" />
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="absolute inset-x-[5cqw] bottom-[2.6cqw] flex items-center justify-between border-t border-[#1D2A22]/12 pt-[1.8cqw] text-[1.2cqw] font-semibold uppercase tracking-[0.2em] text-[#1D2A22]/50">
        <span>Interiors</span>
        <span>Styling</span>
        <span>Consultations</span>
        <span className="text-[#A85A34]">Enquire →</span>
      </div>
    </div>
  )
}

/** Compact phone version of the fictional small-business website concept. */
export function BrandPhoneMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[9/17] w-full overflow-hidden bg-[#F2EDE4] px-[8cqw] pb-[6cqw] pt-[16cqw] text-[#1D2A22]"
    >
      <div className="absolute -right-[12cqw] top-[12cqw] h-[48cqw] w-[48cqw] rounded-full bg-[#D9C9B4]/80 blur-[4cqw]" />
      <div className="absolute -left-[14cqw] bottom-[6cqw] h-[46cqw] w-[46cqw] rounded-full bg-[#C9D2C2]/80 blur-[4cqw]" />

      <div className="relative flex items-center justify-between">
        <span className="font-serif text-[6cqw] font-semibold">Alder &amp; Stone</span>
        <span className="flex flex-col gap-[1.4cqw]">
          <span className="h-[0.8cqw] w-[7cqw] rounded-full bg-[#1D2A22]/65" />
          <span className="h-[0.8cqw] w-[5cqw] rounded-full bg-[#1D2A22]/65" />
        </span>
      </div>

      <div className="relative mt-[9cqw]">
        <p className="text-[2.4cqw] font-semibold uppercase tracking-[0.22em] text-[#A85A34]">
          Interior studio
        </p>
        <p className="mt-[3.2cqw] font-serif text-[9.6cqw] font-medium leading-[0.98] tracking-[-0.02em]">
          Spaces with a quiet <span className="italic">sense of calm.</span>
        </p>
        <p className="mt-[3.4cqw] text-[3.1cqw] leading-[1.6] text-[#4E5D52]">
          Thoughtful interiors for everyday living.
        </p>
        <span className="mt-[4.4cqw] inline-block rounded-full bg-[#A85A34] px-[5cqw] py-[2.9cqw] text-[3cqw] font-semibold text-white">
          Start a project
        </span>
      </div>

      <div className="absolute bottom-[6cqw] left-1/2 h-[35cqw] w-[48cqw] -translate-x-1/2 overflow-hidden rounded-t-[20cqw] rounded-b-[3cqw] bg-[#DCCDB9] shadow-[0_3cqw_5cqw_-2cqw_rgba(29,42,34,0.35)]">
        <div className="absolute inset-x-0 bottom-0 h-[36%] bg-[#B7C1B0]" />
        <div className="absolute bottom-[22%] left-1/2 h-[18cqw] w-[9cqw] -translate-x-1/2 rounded-t-full bg-[#A85A34]/85" />
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Book launch landing page mockups                                          */
/* -------------------------------------------------------------------------- */

export function LaunchSiteMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0719] text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(80%_90%_at_78%_38%,rgba(112,0,240,0.52),transparent_62%),radial-gradient(60%_70%_at_8%_100%,rgba(57,0,168,0.36),transparent_66%)]" />

      <div className="relative flex items-center justify-between px-[5cqw] py-[3cqw]">
        <span className="font-serif text-[2.2cqw] italic">The Quiet Between</span>
        <div className="flex gap-[2.4cqw] text-[1.3cqw] uppercase tracking-[0.2em] text-white/55">
          <span>The novel</span>
          <span>Author</span>
          <span>Launch list</span>
        </div>
        <span className="rounded-full border border-white/20 px-[2cqw] py-[0.8cqw] text-[1.2cqw] uppercase tracking-[0.16em] text-white/75">
          Concept
        </span>
      </div>

      <div className="relative grid grid-cols-12 items-center px-[5cqw] pt-[2.2cqw]">
        <div className="col-span-7">
          <p className="text-[1.35cqw] font-semibold uppercase tracking-[0.26em] text-glow">
            A new novel · coming soon
          </p>
          <p className="mt-[2cqw] font-serif text-[6.6cqw] font-medium leading-[0.94] tracking-[-0.02em]">
            The Quiet <span className="italic">Between</span>
          </p>
          <p className="mt-[2.2cqw] max-w-[34cqw] text-[1.6cqw] leading-[1.6] text-white/60">
            Some silences hold entire worlds. Be first to hear when the new novel arrives.
          </p>

          <div className="mt-[3cqw] flex max-w-[35cqw] items-center gap-[1cqw] rounded-full border border-white/15 bg-white/[0.05] p-[0.8cqw] pl-[2.4cqw]">
            <span className="flex-1 text-[1.45cqw] text-white/40">Your email address</span>
            <span className="rounded-full bg-white px-[2.4cqw] py-[1.15cqw] text-[1.35cqw] font-semibold text-midnight">
              Join the launch list
            </span>
          </div>
          <p className="mt-[1.5cqw] text-[1.15cqw] text-white/35">
            Concept sign-up — not a live form
          </p>
        </div>

        <div className="relative col-span-5 h-[44cqw]">
          <div className="absolute left-1/2 top-1/2 h-[37cqw] w-[37cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-glow/25" />
          <div className="absolute left-1/2 top-1/2 h-[29cqw] w-[29cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/40 blur-[5cqw]" />
          <div className="absolute left-1/2 top-1/2 w-[22cqw] -translate-x-1/2 -translate-y-1/2 rotate-[5deg]">
            <BookCover variant="quiet" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function LaunchPhoneMockup() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[9/17] w-full overflow-hidden bg-[#0C0719] px-[8cqw] pb-[6cqw] pt-[15cqw] text-center text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(85%_55%_at_50%_38%,rgba(112,0,240,0.5),transparent_68%),radial-gradient(70%_50%_at_50%_100%,rgba(57,0,168,0.3),transparent_70%)]" />

      <p className="relative text-[2.5cqw] font-semibold uppercase tracking-[0.26em] text-glow">
        A new novel
      </p>
      <p className="relative mt-[2.4cqw] font-serif text-[7.6cqw] font-medium leading-[1] tracking-[-0.02em]">
        The Quiet <span className="italic">Between</span>
      </p>

      <div className="relative mx-auto mt-[6cqw] h-[55cqw] w-[55cqw]">
        <div className="absolute inset-0 rounded-full border border-glow/25" />
        <div className="absolute inset-[6cqw] rounded-full bg-primary/40 blur-[6cqw]" />
        <div className="absolute left-1/2 top-1/2 w-[34cqw] -translate-x-1/2 -translate-y-1/2 rotate-[4deg]">
          <BookCover variant="quiet" />
        </div>
      </div>

      <p className="relative mt-[6cqw] text-[3.3cqw] leading-[1.55] text-white/60">
        Some silences hold entire worlds.
      </p>

      <div className="relative mt-[5cqw] rounded-full border border-white/15 bg-white/[0.06] p-[1.5cqw] pl-[3.6cqw] text-left text-[2.9cqw] text-white/40">
        Your email address
      </div>
      <div className="relative mt-[2.4cqw] rounded-full bg-white px-[4cqw] py-[3.2cqw] text-[2.9cqw] font-semibold text-midnight">
        Join the launch list
      </div>
      <p className="relative mt-[2.6cqw] text-[2.1cqw] text-white/35">Concept demo</p>
    </div>
  )
}
