import type { ProjectVisualKind } from '@/data/site'
import { cn } from '@/lib/utils'
import {
  AuthorSiteMockup,
  BrandSiteMockup,
  BrowserFrame,
  LaunchPhoneMockup,
  LaunchSiteMockup,
  PhoneFrame,
} from './Mockups'

interface ProjectVisualProps {
  kind: ProjectVisualKind
  className?: string
}

/**
 * Visual preview for a portfolio project. Concept visuals are drawn with CSS
 * and container queries so they remain crisp at any display size.
 *
 * The "Concept Project" label is rendered next to each visual by the page
 * that uses it, keeping the mockup chrome (browser URL bar, launch chips)
 * unobstructed.
 */
export function ProjectVisual({ kind, className }: ProjectVisualProps) {
  return (
    <div className={cn('relative aspect-[4/3] w-full overflow-hidden', className)}>
      {kind === 'portfolio' && <PortfolioPreview />}
      {kind === 'launch' && <LaunchPreview />}
      {kind === 'business' && <BusinessPreview />}
    </div>
  )
}

function PortfolioPreview() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(140deg,#F2ECE3_0%,#E3D7C8_54%,#CDBCA9_100%)]">
      {/* Soft editorial backdrop shapes */}
      <div className="absolute -left-[10%] top-[8%] h-[60%] w-[60%] rounded-full bg-white/40 blur-3xl" />
      <div className="absolute -bottom-[18%] -right-[8%] h-[55%] w-[55%] rounded-full border border-[#8C5B2E]/20" />
      <div className="absolute right-[12%] top-[6%] h-[16%] w-[16%] rounded-full border border-[#8C5B2E]/20" />

      <div className="absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2">
        <BrowserFrame url="author-portfolio.example" tone="light">
          <AuthorSiteMockup theme="light" />
        </BrowserFrame>
      </div>
    </div>
  )
}

function LaunchPreview() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(135deg,#1B0F36_0%,#3900A8_56%,#0C0719_100%)]">
      <div className="absolute -left-[16%] top-[10%] h-[65%] w-[65%] rounded-full bg-primary/35 blur-3xl" />
      <div className="absolute right-[8%] top-[8%] h-[26%] w-[26%] rounded-full border border-glow/20" />

      <div className="absolute left-[5%] top-[12%] w-[76%]">
        <BrowserFrame url="launch-page.example" tone="dark">
          <LaunchSiteMockup />
        </BrowserFrame>
      </div>

      <div className="absolute bottom-[5%] right-[4%] w-[24%]">
        <PhoneFrame>
          <LaunchPhoneMockup />
        </PhoneFrame>
      </div>
    </div>
  )
}

function BusinessPreview() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[linear-gradient(140deg,#EFE6D8_0%,#D9C9B4_52%,#B9C4B1_100%)]">
      <div className="absolute -right-[12%] -top-[18%] h-[62%] w-[62%] rounded-full bg-[#F7F3EC]/55 blur-3xl" />
      <div className="absolute -bottom-[24%] -left-[10%] h-[60%] w-[60%] rounded-full border border-[#1D2A22]/12" />
      <div className="absolute left-[9%] top-[7%] h-[20%] w-[20%] rounded-full border border-[#A85A34]/25" />

      <div className="absolute left-1/2 top-1/2 w-[86%] -translate-x-1/2 -translate-y-1/2">
        <BrowserFrame url="alder-and-stone.example" tone="light">
          <BrandSiteMockup />
        </BrowserFrame>
      </div>
    </div>
  )
}
