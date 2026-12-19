import { cn } from '@/lib/utils'
import { AuthorSiteMockup, BrandSiteMockup } from './Mockups'

export type WebsiteTypeVariant = 'business' | 'author' | 'showcase' | 'launch'

interface WebsiteTypePreviewProps {
  variant: WebsiteTypeVariant
  className?: string
}

/**
 * Compact concept previews for the four website directions.
 * Decorative visuals drawn in CSS with container-relative units.
 */
export function WebsiteTypePreview({ variant, className }: WebsiteTypePreviewProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('site-mock relative aspect-[16/10] w-full overflow-hidden', className)}
    >
      {variant === 'business' && (
        <div className="absolute inset-0">
          <BrandSiteMockup className="h-full" />
        </div>
      )}
      {variant === 'author' && (
        <div className="absolute inset-0">
          <AuthorSiteMockup theme="light" className="h-full" />
        </div>
      )}
      {variant === 'showcase' && <ShowcasePreview />}
      {variant === 'launch' && <LaunchPreview />}

      <span className="absolute right-3 top-3 z-20 rounded-full bg-midnight/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
        Concept preview
      </span>
    </div>
  )
}

/** Fictional designer portfolio concept ("Mara Lane"). */
function ShowcasePreview() {
  return (
    <div className="absolute inset-0 bg-[#100D18] text-[#F7F3EC]">
      <div className="absolute inset-0 bg-[radial-gradient(60%_85%_at_82%_18%,rgba(185,138,255,0.2),transparent_64%),radial-gradient(45%_60%_at_4%_100%,rgba(112,0,240,0.24),transparent_70%)]" />

      <div className="relative flex items-center justify-between px-[5cqw] py-[3cqw]">
        <span className="font-serif text-[2.4cqw] font-semibold tracking-[0.01em]">Mara Lane</span>
        <div className="flex items-center gap-[2.4cqw] text-[1.25cqw] font-semibold uppercase tracking-[0.18em] text-white/50">
          <span>Work</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <span className="rounded-full border border-white/20 px-[2cqw] py-[0.8cqw] text-[1.15cqw] font-semibold uppercase tracking-[0.16em] text-white/75">
          Open for projects
        </span>
      </div>

      <div className="relative grid grid-cols-12 items-center gap-[2.4cqw] px-[5cqw] pt-[3cqw]">
        <div className="col-span-6">
          <p className="text-[1.25cqw] font-semibold uppercase tracking-[0.24em] text-glow">
            Independent designer
          </p>
          <p className="mt-[2cqw] font-serif text-[5.4cqw] font-medium leading-[0.98] tracking-[-0.02em]">
            Brands with a <span className="italic">point of view.</span>
          </p>
          <p className="mt-[2.2cqw] max-w-[32cqw] text-[1.5cqw] leading-[1.62] text-white/55">
            A curated portfolio for showcasing selected work, services, and the story behind the
            craft.
          </p>
          <span className="mt-[2.8cqw] inline-block rounded-full bg-[#F7F3EC] px-[2.5cqw] py-[1.15cqw] text-[1.3cqw] font-semibold text-[#16121F]">
            View selected work
          </span>
        </div>

        <div className="col-span-6 grid grid-cols-3 items-end gap-[1.8cqw]">
          <div className="relative aspect-[3/4] -rotate-[2deg] overflow-hidden rounded-[1.2cqw] bg-[#D97843]">
            <div className="absolute -bottom-[20%] -right-[18%] h-[70%] w-[70%] rounded-full bg-[#F4E8D6]/85" />
            <div className="absolute left-[12%] top-[12%] h-[18%] w-[18%] rounded-full border border-[#1D1421]/25" />
            <span className="absolute bottom-[8%] left-[9%] text-[1.1cqw] font-semibold uppercase tracking-[0.16em] text-[#1D1421]/75">
              Identity
            </span>
          </div>

          <div className="relative aspect-[3/4] -translate-y-[2cqw] overflow-hidden rounded-[1.2cqw] bg-[#2B1F63]">
            <div className="absolute left-1/2 top-[42%] h-[48%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-glow/50" />
            <div className="absolute left-1/2 top-[42%] h-[28%] w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/60 blur-[1.5cqw]" />
            <span className="absolute bottom-[8%] left-[9%] text-[1.1cqw] font-semibold uppercase tracking-[0.16em] text-white/75">
              Digital
            </span>
          </div>

          <div className="relative aspect-[3/4] rotate-[2deg] overflow-hidden rounded-[1.2cqw] bg-[#D9D1BF]">
            <div className="absolute left-[14%] top-[14%] h-[46%] w-[58%] rounded-t-[40%] bg-[#3E5A4B]" />
            <div className="absolute bottom-[16%] right-[10%] h-[22%] w-[34%] rounded-full bg-[#A85A34]/80" />
            <span className="absolute bottom-[8%] left-[9%] text-[1.1cqw] font-semibold uppercase tracking-[0.16em] text-[#16121F]/70">
              Editorial
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Fictional launch landing page concept ("Morrow & Co."). */
function LaunchPreview() {
  return (
    <div className="absolute inset-0 bg-[#0B0718] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(65%_85%_at_72%_50%,rgba(112,0,240,0.55),transparent_66%),radial-gradient(50%_60%_at_8%_100%,rgba(57,0,168,0.35),transparent_70%)]" />

      <div className="relative flex items-center justify-between px-[5cqw] py-[3cqw]">
        <span className="font-serif text-[2.3cqw] italic">Morrow &amp; Co.</span>
        <span className="rounded-full border border-white/20 px-[2cqw] py-[0.8cqw] text-[1.15cqw] font-semibold uppercase tracking-[0.18em] text-white/70">
          Launching soon
        </span>
      </div>

      <div className="relative grid grid-cols-12 items-center gap-[2cqw] px-[5cqw] pt-[2.4cqw]">
        <div className="col-span-7">
          <p className="text-[1.25cqw] font-semibold uppercase tracking-[0.24em] text-glow">
            A new collection · Coming soon
          </p>
          <p className="mt-[2cqw] font-serif text-[5.8cqw] font-medium leading-[0.96] tracking-[-0.015em]">
            Something considered is <span className="italic">on its way.</span>
          </p>
          <p className="mt-[2.2cqw] max-w-[34cqw] text-[1.45cqw] leading-[1.6] text-white/55">
            One clear message, one next step, and a direct line to your launch list.
          </p>
          <div className="mt-[2.8cqw] flex max-w-[35cqw] items-center gap-[1cqw] rounded-full border border-white/15 bg-white/[0.05] p-[0.8cqw] pl-[2.2cqw]">
            <span className="flex-1 text-[1.35cqw] text-white/40">Your email address</span>
            <span className="rounded-full bg-white px-[2.2cqw] py-[1cqw] text-[1.25cqw] font-semibold text-midnight">
              Join the list
            </span>
          </div>
        </div>

        <div className="col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-[78%]">
            <div className="absolute -left-[10%] top-[12%] h-[72%] w-[72%] -rotate-[8deg] rounded-[2cqw] border border-white/15 bg-white/[0.05]" />
            <div className="absolute right-0 top-[4%] h-[84%] w-[76%] rotate-[5deg] overflow-hidden rounded-[2cqw] border border-white/15 bg-[#F4E8D6] shadow-[0_3cqw_6cqw_-2cqw_rgba(0,0,0,0.7)]">
              <div className="absolute -right-[22%] -top-[14%] h-[62%] w-[62%] rounded-full bg-[#D97843]/85" />
              <div className="absolute bottom-[18%] left-[10%] h-[36%] w-[52%] rounded-full bg-[#2B1F63]/90" />
              <div className="absolute inset-x-[11%] bottom-[8%] flex items-center justify-between">
                <span className="text-[1.15cqw] font-semibold uppercase tracking-[0.18em] text-[#1D1421]/70">
                  Morrow &amp; Co.
                </span>
                <span className="h-[1.4cqw] w-[1.4cqw] rounded-full bg-[#1D1421]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
