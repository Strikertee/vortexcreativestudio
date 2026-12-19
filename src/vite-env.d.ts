/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Production site origin used for canonical, Open Graph and sitemap URLs. */
  readonly VITE_SITE_URL?: string
  /** Formspree-compatible endpoint that receives contact form submissions. */
  readonly VITE_CONTACT_FORM_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
