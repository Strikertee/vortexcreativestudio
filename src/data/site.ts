export const SITE = {
  name: 'Vortex Creative Studio',
  shortName: 'Vortex',
  tagline: 'Building digital experience that attracts.',
  description:
    'Vortex Creative Studio is a creative web design studio building fast, beautiful websites for small businesses, authors, and growing brands.',
  email: 'vortex.webstudio3@gmail.com',
  phoneDisplay: '09072837245',
  phoneInternational: '+2349072837245',
  phoneHref: 'tel:+2349072837245',
  whatsappDisplay: '+234 907 283 7245',
  whatsappBaseUrl: 'https://wa.me/2349072837245',
  logo: '/logo/vortex-creative-studio-logo.png',
} as const

export interface NavItem {
  label: string
  to: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Website Design', to: '/website-design' },
  { label: 'Our Work', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/** The three service pillars shown in the hero, footer, and website-design page. */
export const SERVICE_LINKS: NavItem[] = [
  { label: 'Website Design', to: '/website-design#website-design' },
  { label: 'Author Website', to: '/website-design#author-website' },
  { label: 'Digital Experience', to: '/website-design#digital-experience' },
]

export const SERVICE_OPTIONS = [
  { value: 'website-design', label: 'Website Design' },
  { value: 'author-website', label: 'Author Website' },
  { value: 'digital-experience', label: 'Digital Experience' },
  { value: 'general', label: 'General Enquiry' },
] as const

export type ServiceValue = (typeof SERVICE_OPTIONS)[number]['value']

export const SERVICE_VALUES = SERVICE_OPTIONS.map((option) => option.value) as [
  ServiceValue,
  ...ServiceValue[],
]

export const SERVICE_LABELS: Record<ServiceValue, string> = {
  'website-design': 'Website Design',
  'author-website': 'Author Website',
  'digital-experience': 'Digital Experience',
  general: 'General Enquiry',
}

/**
 * Contact-page query parameters map to form service values.
 * Example: /contact?service=author-website
 */
export const SERVICE_QUERY_MAP: Record<string, ServiceValue> = {
  'website-design': 'website-design',
  'author-website': 'author-website',
  'digital-experience': 'digital-experience',
  general: 'general',
}

export const WEBSITE_DESIGN_SERVICES = [
  'Custom, goal-led website design',
  'Responsive layouts for every screen',
  'Clear navigation and calls to action',
  'Fast, search-friendly page structure',
  'Launch support and clear handover',
] as const

export const AUTHOR_WEBSITE_SERVICES = [
  'Personal author websites',
  'Book showcase and catalogue pages',
  'Author bio, press, and media',
  'Reader links and newsletter sign-ups',
  'Book launch landing pages',
] as const

export const DIGITAL_EXPERIENCE_SERVICES = [
  'Focused landing pages with one clear goal',
  'Website redesigns and refreshes',
  'Enquiry and sign-up journeys',
  'Newsletter, booking, and retailer links',
  'Mobile-first interactive details',
] as const

export interface FaqItem {
  question: string
  answer: string
}

export const WEBSITE_DESIGN_FAQS: FaqItem[] = [
  {
    question: 'How much does a website cost?',
    answer:
      'Every website is scoped around what you need, so we do not publish fixed prices. After a short discovery conversation, we provide a clear quote and scope for your project.',
  },
  {
    question: 'Do I need all my content ready before we start?',
    answer:
      'Not at all. It helps to have your services, bio, or book details and any images you want to use, but we guide the structure and show you what is needed as we go.',
  },
  {
    question: 'Will my website work on phones and tablets?',
    answer:
      'Yes. Every site is designed and built responsively, then checked across screen sizes so visitors can explore your business, books, or work comfortably wherever they find you.',
  },
  {
    question: 'Can I update the website myself?',
    answer:
      'That depends on the build and the tools we agree on. We talk through how often you expect to update the site and what kind of handover makes sense for you.',
  },
  {
    question: 'Can you redesign my existing website?',
    answer:
      'Yes. We can review what you already have, keep what works, and recommend whether a focused refresh or a full redesign is the better route.',
  },
  {
    question: 'Can you connect a newsletter, booking, or retailer tool?',
    answer:
      'We can discuss integrations such as enquiry forms, newsletter sign-ups, booking links, or retailer links. The right options are confirmed in your project scope.',
  },
  {
    question: 'Do you work with small businesses as well as authors?',
    answer:
      'Yes. We work with small businesses, authors, and growing brands. The website is built around your goals, your audience, and your budget, not a template.',
  },
  {
    question: 'How long does a website project take?',
    answer:
      'Timeline depends on scope, content readiness, and feedback rounds. We set out a realistic schedule in your proposal before any work begins.',
  },
]

export type ProjectCategory = 'website' | 'landing'
export type ProjectStatus = 'concept' | 'client'
export type ProjectVisualKind = 'portfolio' | 'launch' | 'business'

export interface Project {
  id: string
  number: string
  title: string
  category: ProjectCategory
  categoryLabel: string
  /** The initial portfolio contains concept demonstrations only. */
  status: ProjectStatus
  statusLabel: string
  type: string
  /** One-line summary used on cards. */
  summary: string
  /** Design objective. */
  objective: string
  /** Longer description for the portfolio page. */
  description: string
  /** Features or technologies demonstrated. */
  features: string[]
  /** Service preselected when a visitor asks about a similar project. */
  contactService: ServiceValue
  visual: ProjectVisualKind
  /** Optional field for real client projects added later. */
  client?: string
}

/**
 * Portfolio data.
 *
 * To add a genuine client project later, append an entry with:
 *   status: 'client', statusLabel: 'Client project', client: 'Client name'
 * and provide a preview image or visual component. The card and detail
 * layouts already handle both statuses.
 */
export const PROJECTS: Project[] = [
  {
    id: 'fiction-author-portfolio',
    number: '01',
    title: 'Fiction Author Portfolio',
    category: 'website',
    categoryLabel: 'Website concept',
    status: 'concept',
    statusLabel: 'Concept Project',
    type: 'Author portfolio website',
    summary:
      'An editorial portfolio concept for a fiction author with a growing catalogue, built around atmosphere, voice, and easy book discovery.',
    objective:
      'Explore how a fiction author’s voice can carry across an entire website, from the first headline to the book shelf and author story.',
    description:
      'A warm, literary portfolio concept built around readability and atmosphere. The design pairs a restrained cream palette with expressive serif typography, a structured book catalogue, and clear pathways for readers who want to explore the author’s world.',
    features: [
      'Responsive author portfolio layout',
      'Editorial typography and pacing',
      'Book catalogue and cover presentation',
      'Author biography and reader pathways',
      'Mobile-first composition',
    ],
    contactService: 'author-website',
    visual: 'portfolio',
  },
  {
    id: 'book-launch-landing-page',
    number: '02',
    title: 'Book Launch Landing Page',
    category: 'landing',
    categoryLabel: 'Landing page concept',
    status: 'concept',
    statusLabel: 'Concept Project',
    type: 'Book launch landing page',
    summary:
      'A single-purpose launch page concept designed to build anticipation, centre the book, and give readers one clear next step.',
    objective:
      'Create a focused destination for a book launch that turns curiosity into a simple, low-friction action.',
    description:
      'A dark, cinematic launch concept with a strong cover moment and a clear sign-up path. The layout prioritises one message and one action, using scale, restraint, and a compact mobile view to keep the book at the centre.',
    features: [
      'Book-led responsive hero',
      'Newsletter sign-up concept',
      'Single clear call to action',
      'Mobile and desktop compositions',
      'Shareable launch-page structure',
    ],
    contactService: 'digital-experience',
    visual: 'launch',
  },
  {
    id: 'growing-brand-website',
    number: '03',
    title: 'Growing Brand Website',
    category: 'website',
    categoryLabel: 'Website concept',
    status: 'concept',
    statusLabel: 'Concept Project',
    type: 'Small business website',
    summary:
      'A warm, confident website concept for a growing lifestyle brand — designed to turn a strong first impression into a genuine enquiry.',
    objective:
      'Explore how clear storytelling, considered visuals, and an obvious next step can help a small business feel established online.',
    description:
      'A polished small-business website concept built around clarity and warmth. The design pairs a grounded editorial palette with straightforward navigation, service highlights, and an enquiry path that feels natural. The fictional brand and details shown are used for illustration only.',
    features: [
      'Responsive brand homepage',
      'Service and story sections',
      'Clear enquiry pathways',
      'Editorial colour and typography system',
      'Mobile-first composition',
    ],
    contactService: 'website-design',
    visual: 'business',
  },
]

export function getProject(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id)
}
