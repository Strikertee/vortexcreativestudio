import { ArrowRight, ArrowUpRight, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectVisual } from '@/components/visuals/ProjectVisual'
import { VortexRings } from '@/components/visuals/Decor'
import { PROJECTS } from '@/data/site'

export function FeaturedWork() {
  return (
    <section className="relative overflow-hidden bg-midnight py-24 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_52%_at_88%_10%,rgba(112,0,240,0.18),transparent_68%),radial-gradient(40%_45%_at_0%_100%,rgba(57,0,168,0.16),transparent_72%)]"
      />
      <VortexRings className="pointer-events-none absolute -right-52 top-10 h-[38rem] w-[38rem] text-glow opacity-40" />

      <div className="container-page relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            theme="on-dark"
            className="lg:col-span-8"
            eyebrow="Concept demonstrations"
            title={
              <>
                A glimpse of what your brand{' '}
                <span className="serif-accent text-glow">could become.</span>
              </>
            }
            description="Three original concepts exploring how small businesses, authors, and growing brands can show up online. Each is a demonstration, not a client engagement."
          />

          <Reveal delay={0.15} className="lg:col-span-4 lg:justify-self-end">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white/60">
              <Info className="h-3.5 w-3.5 text-glow" aria-hidden="true" />
              Concept projects only
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-7">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.08}>
              <article className="h-full">
                <Link
                  to={`/portfolio#${project.id}`}
                  className="group flex h-full flex-col rounded-[4px]"
                >
                  <div className="relative overflow-hidden rounded-[4px]">
                    <ProjectVisual
                      kind={project.visual}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.2em]">
                    <span className="text-glow">{project.statusLabel}</span>
                    <span className="text-white/40">
                      {project.categoryLabel} · {project.number}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[1.45rem] font-medium leading-snug tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-glow">
                    {project.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
                    {project.summary}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
                    View concept
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 flex justify-center">
          <Button
            to="/portfolio"
            size="lg"
            variant="outline-light"
            icon={<ArrowRight className="h-4 w-4" />}
          >
            View all concept work
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
