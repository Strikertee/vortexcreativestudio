import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Info,
  LoaderCircle,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useSearchParams } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import {
  SERVICE_OPTIONS,
  SERVICE_QUERY_MAP,
  type ServiceValue,
} from '@/data/site'
import {
  buildEmailDraftUrl,
  buildWhatsAppUrl,
  isServiceValue,
  submitContactForm,
  type ContactPayload,
} from '@/lib/contact'
import { cn } from '@/lib/utils'

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(100, 'Please keep your name under 100 characters.'),
  email: z
    .email('Please enter a valid email address.')
    .max(200, 'Please use an email address under 200 characters.'),
  service: z.string().min(1, 'Please choose a service.'),
  projectName: z
    .string()
    .trim()
    .max(150, 'Please keep the business, project, or book name under 150 characters.'),
  message: z
    .string()
    .trim()
    .min(20, 'Please share a little more about your project (at least 20 characters).')
    .max(2500, 'Please keep your message under 2,500 characters.'),
  // Honeypot field. Real visitors never see or fill this.
  company: z.string().max(0, 'Your message could not be sent. Please email us directly.'),
})

type ContactFormValues = z.infer<typeof contactSchema>

type FormFeedback =
  | { kind: 'success'; name: string }
  | { kind: 'not-configured'; payload: ContactPayload }
  | { kind: 'error'; payload: ContactPayload; message: string }

const fieldClasses =
  'w-full rounded-[6px] border bg-white px-4 py-3 text-[0.95rem] text-midnight placeholder:text-ink-soft/50 transition-[border-color,box-shadow] duration-200 focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-lavender/60'

const labelClasses = 'mb-2 block text-sm font-medium text-midnight'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null

  return (
    <p
      id={id}
      role="alert"
      className="mt-2 flex items-start gap-1.5 text-xs font-medium leading-relaxed text-red-700"
    >
      <AlertCircle className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  )
}

interface FallbackActionsProps {
  payload: ContactPayload
  onBack: () => void
  backLabel: string
}

function FallbackActions({ payload, onBack, backLabel }: FallbackActionsProps) {
  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          href={buildEmailDraftUrl(payload)}
          icon={<Mail className="h-4 w-4" />}
          iconPosition="left"
          className="w-full sm:w-auto"
        >
          Open email draft
        </Button>
        <Button
          href={buildWhatsAppUrl(payload)}
          external
          variant="outline-dark"
          icon={<MessageCircle className="h-4 w-4" />}
          iconPosition="left"
          className="w-full sm:w-auto"
        >
          Continue on WhatsApp
        </Button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ink-soft">
        Both links are pre-filled with the details you entered, so you will not need to retype
        your message. Email opens in your mail app; WhatsApp opens in a new tab.
      </p>

      <button
        type="button"
        onClick={onBack}
        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-violet"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {backLabel}
      </button>
    </div>
  )
}

interface FeedbackPanelProps {
  feedback: FormFeedback
  onReset: () => void
  onBack: () => void
}

function FeedbackPanel({ feedback, onReset, onBack }: FeedbackPanelProps) {
  if (feedback.kind === 'success') {
    return (
      <div
        role="status"
        tabIndex={-1}
        className="rounded-[6px] border border-emerald-700/20 bg-emerald-50/70 p-6 outline-none sm:p-8"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700/10 text-emerald-800">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-midnight">
          Message sent.
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
          Thank you{feedback.name ? `, ${feedback.name}` : ''}. Your enquiry has been delivered
          to Vortex Creative Studio. We will reply by email at the address you provided.
        </p>
        <Button
          type="button"
          variant="outline-dark"
          className="mt-6"
          onClick={onReset}
        >
          Send another message
        </Button>
      </div>
    )
  }

  if (feedback.kind === 'not-configured') {
    return (
      <div
        role="status"
        tabIndex={-1}
        className="rounded-[6px] border border-amber-700/25 bg-amber-50/75 p-6 outline-none sm:p-8"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-700/10 text-amber-800">
          <Info className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-midnight">
          Almost there — nothing was sent yet.
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
          Online form delivery has not been configured for this website yet, so your message was{' '}
          <strong className="font-semibold text-midnight">not submitted</strong>. Your details are
          still here. Send them directly using one of the options below:
        </p>

        <FallbackActions
          payload={feedback.payload}
          onBack={onBack}
          backLabel="Back to the form"
        />
      </div>
    )
  }

  return (
    <div
      role="alert"
      tabIndex={-1}
      className="rounded-[6px] border border-red-700/20 bg-red-50/70 p-6 outline-none sm:p-8"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-red-700/10 text-red-800">
        <AlertCircle className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-midnight">
        Message not sent.
      </h3>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
        {feedback.message} Your details are still here, so nothing is lost.
      </p>

      <FallbackActions
        payload={feedback.payload}
        onBack={onBack}
        backLabel="Back to the form to try again"
      />
    </div>
  )
}

interface ContactFormProps {
  className?: string
}

export function ContactForm({ className }: ContactFormProps) {
  const [searchParams] = useSearchParams()
  const queryService = searchParams.get('service')
  const initialService: ServiceValue | undefined = queryService
    ? SERVICE_QUERY_MAP[queryService]
    : undefined

  const [feedback, setFeedback] = useState<FormFeedback | null>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      service: initialService ?? '',
      projectName: '',
      message: '',
      company: '',
    },
  })

  // Preselect the service when arriving from a service CTA such as
  // /contact?service=website-design.
  useEffect(() => {
    if (initialService) {
      setValue('service', initialService)
    }
  }, [initialService, setValue])

  // Move keyboard focus to feedback panels when they replace the form.
  useEffect(() => {
    if (!feedback) return
    const frame = window.requestAnimationFrame(() => {
      feedbackRef.current?.focus()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [feedback])

  const messageValue = useWatch({ control, name: 'message' }) ?? ''
  const messageLength = messageValue.length

  const onSubmit = async (values: ContactFormValues) => {
    if (!isServiceValue(values.service)) {
      setError('service', { type: 'validate', message: 'Please choose a service.' })
      return
    }

    const payload: ContactPayload = {
      fullName: values.fullName,
      email: values.email,
      service: values.service,
      projectName: values.projectName || undefined,
      message: values.message,
      company: values.company || undefined,
    }

    const result = await submitContactForm(payload)

    if (result.status === 'success') {
      setFeedback({ kind: 'success', name: values.fullName })
      reset({
        fullName: '',
        email: '',
        service: initialService ?? '',
        projectName: '',
        message: '',
        company: '',
      })
      return
    }

    if (result.status === 'not-configured') {
      setFeedback({ kind: 'not-configured', payload })
      return
    }

    setFeedback({ kind: 'error', payload, message: result.message })
  }

  const handleReset = () => {
    setFeedback(null)
    window.requestAnimationFrame(() => setFocus('fullName'))
  }

  const handleBack = () => {
    setFeedback(null)
  }

  return (
    <div
      ref={feedbackRef}
      tabIndex={-1}
      className={cn(
        'relative overflow-hidden rounded-[8px] border border-line bg-white p-6 shadow-[0_38px_75px_-52px_rgba(23,19,31,0.4)] outline-none sm:p-8 lg:p-10',
        className,
      )}
    >
      {feedback ? (
        <FeedbackPanel feedback={feedback} onReset={handleReset} onBack={handleBack} />
      ) : (
        <>
          <div className="mb-7 flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Project enquiry form
            </p>
            <p className="text-xs text-ink-soft">
              Fields marked <span className="font-semibold text-primary">*</span> are required
            </p>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            aria-label="Project enquiry"
            aria-busy={isSubmitting}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-full-name" className={labelClasses}>
                  Full name <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  disabled={isSubmitting}
                  aria-invalid={errors.fullName ? true : undefined}
                  aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                  className={cn(
                    fieldClasses,
                    errors.fullName
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/10'
                      : 'border-line hover:border-midnight/25',
                  )}
                  {...register('fullName')}
                />
                <FieldError id="contact-full-name-error" message={errors.fullName?.message} />
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClasses}>
                  Email address <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  disabled={isSubmitting}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={cn(
                    fieldClasses,
                    errors.email
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/10'
                      : 'border-line hover:border-midnight/25',
                  )}
                  {...register('email')}
                />
                <FieldError id="contact-email-error" message={errors.email?.message} />
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-service" className={labelClasses}>
                  Service interested in <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <div className="relative">
                  <select
                    id="contact-service"
                    disabled={isSubmitting}
                    aria-invalid={errors.service ? true : undefined}
                    aria-describedby={errors.service ? 'contact-service-error' : undefined}
                    className={cn(
                      fieldClasses,
                      'appearance-none pr-11',
                      errors.service
                        ? 'border-red-600 focus:border-red-600 focus:ring-red-600/10'
                        : 'border-line hover:border-midnight/25',
                    )}
                    {...register('service')}
                  >
                    <option value="">Select a service</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft"
                    aria-hidden="true"
                  />
                </div>
                <FieldError id="contact-service-error" message={errors.service?.message} />
              </div>

              <div>
                <label htmlFor="contact-project" className={labelClasses}>
                  Business, project, or book name{' '}
                  <span className="font-normal text-ink-soft/75">(optional)</span>
                </label>
                <input
                  id="contact-project"
                  type="text"
                  autoComplete="off"
                  placeholder="e.g. your business, book title, or website idea"
                  disabled={isSubmitting}
                  aria-invalid={errors.projectName ? true : undefined}
                  aria-describedby={errors.projectName ? 'contact-project-error' : undefined}
                  className={cn(
                    fieldClasses,
                    errors.projectName
                      ? 'border-red-600 focus:border-red-600 focus:ring-red-600/10'
                      : 'border-line hover:border-midnight/25',
                  )}
                  {...register('projectName')}
                />
                <FieldError id="contact-project-error" message={errors.projectName?.message} />
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor="contact-message" className={labelClasses}>
                  Message <span className="text-primary" aria-hidden="true">*</span>
                </label>
                <span
                  className={cn(
                    'text-xs tabular-nums',
                    messageLength > 2500 ? 'font-medium text-red-700' : 'text-ink-soft/70',
                  )}
                  aria-hidden="true"
                >
                  {messageLength} / 2500
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={6}
                placeholder="Tell us about your business, book, or brand, who it is for, what you would like your website to achieve, and anything else that would help us understand your project."
                disabled={isSubmitting}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                className={cn(
                  fieldClasses,
                  'min-h-[150px] resize-y leading-relaxed',
                  errors.message
                    ? 'border-red-600 focus:border-red-600 focus:ring-red-600/10'
                    : 'border-line hover:border-midnight/25',
                )}
                {...register('message')}
              />
              <p id="contact-message-hint" className="mt-2 text-xs text-ink-soft/75">
                A few sentences are plenty. Please do not include passwords or sensitive personal
                information.
              </p>
              <FieldError id="contact-message-error" message={errors.message?.message} />
            </div>

            {/* Honeypot field for basic spam protection */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register('company')}
              />
            </div>

            <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="w-full sm:w-auto"
                icon={
                  isSubmitting ? (
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )
                }
              >
                {isSubmitting ? 'Sending…' : 'Send Enquiry'}
              </Button>

              <p className="max-w-xs text-xs leading-relaxed text-ink-soft">
                Your details are only used to respond to this enquiry.
              </p>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
