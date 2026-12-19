import {
  ArrowRight,
  ArrowUpRight,
  Lock,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHero } from '@/components/layout/PageHero'
import { ContactForm } from '@/components/sections/ContactForm'
import { Button } from '@/components/ui/Button'
import { PageShell } from '@/components/ui/PageShell'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Seo } from '@/components/ui/Seo'
import { SITE } from '@/data/site'
import { cn } from '@/lib/utils'

const CONTACT_METHODS = [
  {
    icon: Mail,
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    description: 'Best for project details, briefs, and longer questions.',
    external: false,
    breakAll: true,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: SITE.whatsappDisplay,
    href: SITE.whatsappBaseUrl,
    description: 'A quick, friendly way to start a conversation.',
    external: true,
    breakAll: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: SITE.phoneDisplay,
    href: SITE.phoneHref,
    description: 'Prefer to talk? Give the studio a call.',
    external: false,
    breakAll: false,
  },
]

const NEXT_STEPS = [
  {
    number: '01',
    title: 'We read your message',
    description:
      'We look at the details you share and consider how your business, book, or brand might come to life online.',
  },
  {
    number: '02',
    title: 'We ask helpful questions',
    description:
      'If anything is unclear, we will ask before recommending a direction — so our advice fits your situation.',
  },
  {
    number: '03',
    title: 'You receive a considered reply',
    description:
      'We share our thoughts and a clear next step. There is no obligation and no pressure to proceed.',
  },
]

export default function ContactPage() {
  return (
    <PageShell>
      <Seo
        title="Contact | Start a Website Project | Vortex Creative Studio"
        description="Contact Vortex Creative Studio about website design, an author website, or a digital experience. Send an enquiry, email vortex.webstudio3@gmail.com, or message us on WhatsApp."
        path="/contact"
      />

      <PageHero
        eyebrow="Contact Vortex Creative Studio"
        title={
          <>
            Let’s talk about your{' '}
            <span className="serif-accent block text-glow">next website.</span>
          </>
        }
        description="Whether you are launching a small business, sharing a new book, or growing your brand, tell us what you have in mind. We would love to hear about it."
        actions={
          <>
            <Button
              href={`mailto:${SITE.email}`}
              size="lg"
              icon={<Mail className="h-4 w-4" />}
              iconPosition="left"
            >
              Email the studio
            </Button>
            <Button
              href={SITE.whatsappBaseUrl}
              external
              size="lg"
              variant="outline-light"
              icon={<MessageCircle className="h-4 w-4" />}
              iconPosition="left"
            >
              Chat on WhatsApp
            </Button>
          </>
        }
        meta={
          <p className="text-sm text-white/50">
            Prefer to write it out?{' '}
            <Link
              to="/contact#enquiry"
              className="link-editorial font-medium text-white/80 hover:text-white"
            >
              Use the enquiry form below
            </Link>
          </p>
        }
      />

      {/* Enquiry section */}
      <section
        id="enquiry"
        className="section-light scroll-mt-24 bg-lavender py-24 text-ink lg:py-32"
      >
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Start a conversation"
                title={
                  <>
                    Tell us about{' '}
                    <span className="serif-accent text-primary">your project.</span>
                  </>
                }
                description="Share a little about your business, book, or brand and what you need online. We will read your message personally and reply with a clear next step."
              />

              <div className="mt-10 space-y-3.5">
                {CONTACT_METHODS.map((method, index) => {
                  const Icon = method.icon
                  return (
                    <Reveal key={method.label} delay={0.06 * index} y={18}>
                      <a
                        href={method.href}
                        {...(method.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="group flex items-start gap-4 rounded-[6px] border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-[0_24px_45px_-35px_rgba(23,19,31,0.4)]"
                      >
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lavender text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-4">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft/75">
                              {method.label}
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-ink-soft/40 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                              aria-hidden="true"
                            />
                          </span>
                          <span
                            className={cn(
                              'mt-1.5 block font-display text-[1.02rem] font-medium tracking-[-0.01em] text-midnight',
                              method.breakAll && 'break-all',
                            )}
                          >
                            {method.value}
                            {method.external && (
                              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                            )}
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-ink-soft">
                            {method.description}
                          </span>
                        </span>
                      </a>
                    </Reveal>
                  )
                })}
              </div>

              <Reveal delay={0.18}>
                <p className="mt-6 flex items-start gap-2.5 border-t border-line pt-6 text-xs leading-relaxed text-ink-soft">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  Your details are only used to respond to your enquiry. We do not sell or share
                  your information.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1} y={26}>
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section className="section-light bg-white py-24 text-ink lg:py-32">
        <div className="container-page">
          <SectionHeading
            align="center"
            eyebrow="What happens next"
            title={
              <>
                A simple, human{' '}
                <span className="serif-accent text-primary">next step.</span>
              </>
            }
            description="No automated sales sequence and no pressure. Here is what you can expect after you reach out."
          />

          <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-line pt-10 md:grid-cols-3 lg:mt-16">
            {NEXT_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.07}>
                <article>
                  <span
                    className="font-serif text-[2.1rem] italic leading-none text-primary/75"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.02em] text-midnight">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-ink-soft">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} className="mt-14">
            <div className="flex flex-col items-start justify-between gap-4 rounded-[6px] border border-line bg-lavender px-6 py-5 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-ink-soft">
                <span className="font-medium text-midnight">Prefer to reach us directly?</span> Email{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="link-editorial break-all font-semibold text-primary"
                >
                  {SITE.email}
                </a>{' '}
                or message us on{' '}
                <a
                  href={SITE.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-editorial font-semibold text-primary"
                >
                  WhatsApp
                </a>
                .
              </p>
              <Link
                to="/portfolio"
                className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-midnight transition-colors hover:text-primary"
              >
                Browse concept work
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}
