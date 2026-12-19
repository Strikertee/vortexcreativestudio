import { useEffect } from 'react'
import { SITE } from '@/data/site'
import { SITE_URL } from '@/lib/seo'

interface SeoProps {
  title: string
  description: string
  /** Route path beginning with "/" (never includes a hash). */
  path: string
  type?: 'website' | 'article'
  image?: string
  noindex?: boolean
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href: string | null) {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) {
    element?.remove()
    return
  }
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

/**
 * Updates document metadata on client-side route changes.
 * Static defaults live in index.html for crawlers and social scrapers.
 */
export function Seo({ title, description, path, type = 'website', image, noindex = false }: SeoProps) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
    const url = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`
    const imageUrl = `${SITE_URL}${image ?? '/og-image.jpg'}`

    document.title = title

    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:site_name', SITE.name)
    upsertMeta('property', 'og:image', imageUrl)
    upsertMeta('property', 'og:image:alt', `${SITE.name} — ${SITE.tagline}`)
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', imageUrl)

    upsertCanonical(noindex ? null : url)
  }, [title, description, path, type, image, noindex])

  return null
}
