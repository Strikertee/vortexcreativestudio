# AGENTS.md — Vortex Creative Studio

## Project Identity

Project: Vortex Creative Studio Website

Business type: Author-focused creative agency.

Primary audience:
- Independent authors.
- Self-published authors.
- Fiction and non-fiction writers.
- Emerging authors.
- Traditionally published authors.

Primary services:
1. Book Promotion and Reader Outreach.
2. Author Website Design and Development.

Business email: vortex.webstudio3@gmail.com

Business phone: 09072837245

WhatsApp number: +2349072837245

WhatsApp URL: https://wa.me/2349072837245

## 1. Core Development Rules

- Build production-quality software.
- Use TypeScript wherever applicable.
- Prefer reusable components.
- Avoid unnecessary complexity.
- Maintain clean separation of concerns.
- Keep components focused and maintainable.
- Use semantic HTML.
- Follow accessibility best practices.
- Avoid duplicated code.
- Do not introduce unnecessary dependencies.
- Never break existing functionality without a valid reason.
- Inspect the repository before modifying it.
- Do not overwrite existing configuration blindly.

## 2. Brand Guidelines

Official brand name: Vortex Creative Studio.

Existing identity:
- Stylized V symbol.
- Circular vortex motif.
- Cursor illustration.
- Purple gradients.
- Black and white contrast.

Preserve this identity.

### Official colour tokens

```css
:root {
  --color-primary: #7000F0;
  --color-violet: #3900A8;
  --color-midnight: #090711;
  --color-charcoal: #171421;
  --color-white: #FFFFFF;
  --color-lavender: #F5F2FA;
  --color-lavender-glow: #B98AFF;
}
```

### Typography

- Space Grotesk: Main headings.
- Playfair Display: Selected editorial headings.
- Inter: Body text and interface elements.

### Visual direction

Use a hybrid dark-premium and light-editorial aesthetic.

Preferred design characteristics:
- Sophisticated.
- Modern.
- Editorial.
- Premium.
- Creative.
- Minimal but visually engaging.

Avoid:
- Generic SaaS designs.
- Excessive gradients.
- Excessive glowing effects.
- Inconsistent spacing.
- Unnecessary glassmorphism.
- Overcrowded sections.
- Generic template layouts.

## 3. Technology

Preferred stack:
- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- Framer Motion.
- React Router.
- Lucide React.
- React Hook Form.
- Zod.

Use compatible versions.

Do not migrate the existing stack unless necessary and justified.

## 4. Website Routes

Required routes:

- /
- /book-promotion
- /website-design
- /portfolio
- /about
- /contact

Implement a custom not-found page.

Keep navigation consistent across routes.

## 5. Service Definitions

### Book Promotion

Services may include:
- Goodreads reader outreach.
- Independent reader review opportunities.
- Book visibility campaigns.
- Reader engagement.
- Custom promotional outreach.

Review integrity requirements:
- Never fabricate reviews.
- Never guarantee positive ratings.
- Never promise guaranteed review placement.
- Never manipulate ratings.
- Do not imply Goodreads affiliation.
- Follow relevant platform policies.
- Clearly distinguish reader outreach from paid advertising or other promotional activities.

### Author Website Design

Services may include:
- Author portfolio websites.
- Personal author websites.
- Book showcase websites.
- Book launch landing pages.
- Author branding experiences.

Do not invent package prices.

Use enquiry-based pricing until actual packages are provided.

## 6. Portfolio Integrity

The initial portfolio contains concept demonstrations only.

Required demonstrations:
1. Fiction Author Portfolio.
2. Book Launch Landing Page.
3. Book Discovery Campaign.

Clearly label each as a concept or demonstration.

Never invent:
- Clients.
- Testimonials.
- Client logos.
- Campaign results.
- Review counts.
- Conversion rates.
- Business achievements.

Keep the portfolio architecture ready for genuine projects to be added later.

## 7. Contact Integrations

Business email:

vortex.webstudio3@gmail.com

Phone:

09072837245

WhatsApp:

+2349072837245

Use:

https://wa.me/2349072837245

Use appropriate URL schemes:
- mailto: for email.
- tel: for phone.
- wa.me for WhatsApp.

Contact forms must:
- Validate user input.
- Display meaningful error messages.
- Show submission status.
- Never claim success without successful submission.
- Have a documented integration method.

Do not invent API keys or credentials.

If a real email service is not configured, retain working email and WhatsApp alternatives.

Never expose private credentials in frontend code.

## 8. Component Architecture

Prefer reusable components for:
- Navbar.
- Mobile navigation.
- Footer.
- Buttons.
- Service cards.
- Section headings.
- CTA sections.
- Contact forms.
- FAQ accordions.
- Portfolio cards.
- Page transitions.

Keep page-specific content in the relevant page or section components.

Avoid putting the entire application inside one large component.

## 9. Animation Guidelines

Use Framer Motion for:
- Subtle page transitions.
- Hero entrances.
- Scroll reveals.
- Card hover interactions.
- Small interface transitions.

Animations should enhance usability.

Avoid:
- Excessive movement.
- Long delays.
- Distracting loops.
- Unnecessary animation on every element.

Respect prefers-reduced-motion.

## 10. Responsive Design

Every page must support:
- Mobile.
- Tablet.
- Laptop.
- Desktop.

Use responsive layouts and fluid typography.

Test:
- Navigation.
- Hero sections.
- Images.
- Cards.
- Forms.
- Footer.
- Interactive components.

Do not allow horizontal overflow.

## 11. Accessibility

- Use semantic elements.
- Maintain sufficient colour contrast.
- Include accessible labels.
- Provide useful alt text.
- Ensure keyboard navigation.
- Provide visible focus states.
- Avoid inaccessible custom controls.
- Ensure forms communicate validation errors.

## 12. SEO

Implement:
- Page-specific titles.
- Meta descriptions.
- Open Graph metadata.
- Semantic headings.
- Descriptive URLs.
- Sitemap.
- robots.txt.
- Favicon.
- Canonical URL configuration once the domain is confirmed.

Do not invent the production domain.

## 13. Code Quality

Before completing a task:
- Run TypeScript checks.
- Run linting if configured.
- Run the production build.
- Fix errors introduced by your changes.
- Check console errors.
- Verify internal links.
- Check responsive layouts.

Do not suppress errors just to make a build pass.

Do not use `any` unnecessarily.

Do not leave unused imports, dead components, or abandoned implementations.

## 14. Environment and Configuration

- Keep secrets in environment variables.
- Provide an appropriate `.env.example`.
- Never commit real credentials.
- Document external service configuration.
- Do not assume that a hosting provider or domain has been selected.
- Do not create unnecessary backend infrastructure.

## 15. Working With OpenCode

At the beginning of a task:
1. Inspect the relevant files.
2. Read applicable project instructions.
3. Understand existing implementation.
4. Identify dependencies and affected components.

During implementation:
1. Make focused changes.
2. Reuse existing patterns where appropriate.
3. Avoid unnecessary refactoring.
4. Verify changes as you work.

At the end:
1. Summarize completed work.
2. Report tests performed.
3. Report any unresolved issues.
4. Identify configuration still required.

Do not stop at planning when implementation is requested.

Do not fabricate completed functionality.

## 16. Final Product Standard

Vortex Creative Studio must feel like a premium creative partner for authors.

The website must communicate two clear promises:

1. Helping authors connect their books with readers.
2. Helping authors establish a professional digital presence.

Every design and engineering decision should reinforce these two goals.