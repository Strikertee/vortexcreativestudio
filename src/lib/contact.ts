import {
  SITE,
  SERVICE_LABELS,
  SERVICE_VALUES,
  type ServiceValue,
} from '@/data/site'

export interface ContactPayload {
  fullName: string
  email: string
  service: ServiceValue
  projectName?: string
  message: string
  /** Honeypot field. Real visitors never see or fill this. */
  company?: string
}

export type SubmitResult =
  | { status: 'success' }
  | { status: 'not-configured' }
  | { status: 'error'; message: string }

export function isServiceValue(value: string): value is ServiceValue {
  return (SERVICE_VALUES as readonly string[]).includes(value)
}

const DEFAULT_CONTACT_ENDPOINT = 'https://formspree.io/f/mpprjrvw'

/**
 * Public form endpoint configured at build time.
 * Uses the studio's Formspree form by default. Set VITE_CONTACT_FORM_ENDPOINT
 * to override it, or set it to a blank value to force the email/WhatsApp
 * fallback. See .env.example and README.md for setup details.
 */
export function getContactEndpoint(): string {
  return (
    import.meta.env.VITE_CONTACT_FORM_ENDPOINT ?? DEFAULT_CONTACT_ENDPOINT
  ).trim()
}

export function isContactFormConfigured(): boolean {
  return getContactEndpoint().length > 0
}

/**
 * Sends the enquiry to the configured form endpoint (for example Formspree).
 * It never reports success unless the service confirms a successful response.
 */
export async function submitContactForm(payload: ContactPayload): Promise<SubmitResult> {
  const endpoint = getContactEndpoint()

  if (!endpoint) {
    return { status: 'not-configured' }
  }

  const serviceLabel = SERVICE_LABELS[payload.service]
  const body = {
    name: payload.fullName,
    email: payload.email,
    service: serviceLabel,
    project: payload.projectName?.trim() || 'Not provided',
    message: payload.message,
    _subject: `New enquiry: ${serviceLabel} — ${payload.fullName}`,
    _gotcha: payload.company ?? '',
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      let detail = ''
      try {
        const data: unknown = await response.json()
        if (data && typeof data === 'object') {
          const record = data as {
            error?: string
            errors?: Array<{ message?: string }>
          }
          detail = record.errors?.[0]?.message ?? record.error ?? ''
        }
      } catch {
        // The service did not return JSON; fall back to a clear generic message.
      }

      return {
        status: 'error',
        message:
          detail ||
          'The form service could not accept your message right now. Nothing was sent.',
      }
    }

    return { status: 'success' }
  } catch {
    return {
      status: 'error',
      message:
        'We could not reach the form service. Check your internet connection and try again.',
    }
  }
}

function buildMessageLines(payload: ContactPayload): string[] {
  return [
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Service: ${SERVICE_LABELS[payload.service]}`,
    `Business / project: ${payload.projectName?.trim() || 'Not provided'}`,
    '',
    'Message:',
    payload.message,
  ]
}

/** Pre-filled email draft used when form delivery is unavailable. */
export function buildEmailDraftUrl(payload: ContactPayload): string {
  const subjectLabel =
    payload.service === 'general' ? 'General' : SERVICE_LABELS[payload.service]
  const subject = `${subjectLabel} enquiry — ${payload.fullName}`
  const body = ['Hello Vortex Creative Studio,', '', ...buildMessageLines(payload)].join('\n')
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** Pre-filled WhatsApp message used when form delivery is unavailable. */
export function buildWhatsAppUrl(payload?: ContactPayload): string {
  if (!payload) return SITE.whatsappBaseUrl
  const text = ['Hello Vortex Creative Studio,', '', ...buildMessageLines(payload)].join('\n')
  return `${SITE.whatsappBaseUrl}?text=${encodeURIComponent(text)}`
}
