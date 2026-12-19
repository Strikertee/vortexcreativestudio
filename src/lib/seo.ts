/**
 * Confirmed production URL. Configure VITE_SITE_URL at build time to override
 * it (for example, when connecting a custom domain). Canonical, Open Graph
 * and sitemap URLs depend on it.
 */
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://vortexcreativestudio.onrender.com'
).replace(/\/+$/, '')
