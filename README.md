<div align="center">
  <img src="./public/logo.png" alt="Brisks Estimation" width="180" />
  <h1 align="center">Brisks Estimation</h1>
  <p align="center">
    Professional Construction Estimating Services
    <br />
    <a href="https://brisksestimation.com"><strong>brisksestimation.com »</strong></a>
  </p>

  [![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
  [![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
</div>

A high-performance corporate website for Brisks Estimation, built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Provides construction estimating services, sample estimate downloads, and a contact form with email integration.

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, stats, about, why choose us, delivery process, testimonials, contact form |
| `/services` | Services overview — residential, commercial, industrial segments; architectural & estimating trades |
| `/projects` | Sample estimate library — 17 downloadable `.xlsx` files across MEP, structural, finishes, and sitework |
| `/contact` | Contact form with validation, office locations, FAQ accordion |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | App Router, server components, API routes |
| React 19 | UI rendering |
| TypeScript | Type safety |
| Tailwind CSS v4 | Utility-first styling, design system |
| Framer Motion | Animations & transitions |
| Resend | Transactional email (contact form) |
| Zod | Schema validation (API) |
| Lucide React | Icons |
| next-sitemap | Sitemap generation |

---

## Project Structure

```
app/
├── layout.tsx              # Root layout, metadata, header & footer
├── page.tsx                # Homepage
├── globals.css             # Design tokens, animations, utilities
├── contact/page.tsx        # Contact page with form & FAQ
├── services/page.tsx       # Services & trades overview
├── projects/page.tsx       # Sample estimate library
└── api/contact/route.ts    # Contact form endpoint (Resend)

components/
├── ServicesSection.tsx     # Filterable services grid
├── ProjectsSection.tsx     # Filterable project samples grid
└── site/
    ├── SiteHeader.tsx      # Sticky nav with mobile menu
    └── SiteFooter.tsx      # Footer with offices & links

public/
├── logo.png                # Site logo
└── Samples/                # 17 Excel sample estimate files
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

```env
RESEND_API_KEY=re_xxx    # Required for contact form email
```

See `EMAIL_SETUP.md` for details.

---

## Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## Deployment

### Netlify (recommended)

1. Push to GitHub
2. Import repo in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add `RESEND_API_KEY` environment variable
6. Deploy

A `netlify.toml` and `DEPLOYMENT.md` are included for convenience.

---

## Contact Form API

- **Endpoint:** `POST /api/contact`
- **Validation:** Zod (name 2+, valid email, subject 3+, message 10+)
- **Rate limit:** 5 requests/hour per IP
- **Delivery:** Resend → `info@brisksestimation.com`

---

## Design System

### Colors

- `brand-teal` — `#009CBD`
- `brand-gold` — `#F0B323`
- `neutral-dark` — `#333333`
- `neutral-muted` — `#555555`
- `neutral-light` — `#F9F9F9`

### Typography

- **Headings:** Poppins (600–700)
- **Body:** Open Sans (400–600)
- **Monospace:** Geist Mono

---

## License

Private — Brisks Estimation
