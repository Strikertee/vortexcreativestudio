/**
 * Site URL placeholder. Configure VITE_SITE_URL before launch.
 * Canonical, Open Graph and sitemap URLs depend on it.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://your-domain.com'
).replace(/\/+$/, '')
