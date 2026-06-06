# BrisksEstimating LLC - Website

Professional construction estimating services website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Live Features

### Navigation & Layout
- ✅ Sticky responsive navbar with mobile hamburger menu
- ✅ Smooth scroll anchor navigation (#about, #services, #trades, etc.)
- ✅ Dark footer with social links

### Hero Section
- ✅ Auto-advancing image slider (3 slides, 5-second intervals)
- ✅ Manual prev/next controls
- ✅ Dot indicators
- ✅ "30% OFF" ribbon badge on first slide
- ✅ Smooth Framer Motion animations

### Content Sections

**About Us** (#about)
- 2-column layout with company info
- "14+ Years of Experience" stat highlight
- Key service bullet points

**Services** (#services)
- 3-card grid with Lucide icons
- Professional Estimating, Architectural Services, Bid Management
- Teal accent borders

**Trades We Cover** (#trades)
- 6 Architectural Trades cards
- 12 Estimating Trades cards
- Gold-text titles on teal backgrounds
- Responsive grid layout

**Software Used** (#software)
- 6 software logo placeholders
- Hover effects
- AutoCAD, Bluebeam, 3ds Max, PlanSwift, SketchUp, Xactimate

**Terms & Conditions** (#terms)
- Payment terms
- Revision policy
- Liability, confidentiality, project scope

**Contact Form** (#contact)
- react-hook-form + Zod validation
- Real-time error messages
- Email/phone contact info
- Email integration via **Resend**
- Rate limiting (5 requests/hour/IP)

### SEO & Performance
- ✅ Complete metadata (title, description, OG image)
- ✅ JSON-LD LocalBusiness structured data
- ✅ Sitemap.xml generation
- ✅ Robots.txt
- ✅ Image optimization (AVIF, WebP)
- ✅ Google Fonts preconnect

### Accessibility
- ✅ Skip to main content link
- ✅ Semantic HTML (main landmark)
- ✅ ARIA labels on buttons & icons
- ✅ Proper heading hierarchy (h1 → h2 → h3)
- ✅ Alt text on all images
- ✅ Focus states
- ✅ WCAG AA color contrast

---

## 📁 Project Structure

```
app/
├── layout.tsx              # Root layout, metadata, fonts
├── page.tsx                # Homepage, JSON-LD schema
├── globals.css             # Design tokens, utilities
├── sitemap.ts              # SEO sitemap generation
├── robots.ts               # SEO robots.txt
└── api/
    └── contact/
        └── route.ts        # Email contact endpoint (Resend)

components/
├── Navbar.tsx              # Sticky navigation
├── HeroSlider.tsx          # Auto-advancing slider (Framer Motion)
├── AboutSection.tsx        # Company info
├── ServicesSection.tsx     # 3-service cards
├── TradesSection.tsx       # 18 trade cards
├── SoftwareSection.tsx     # 6 software logos
├── TermsSection.tsx        # Terms & conditions
├── ContactSection.tsx      # Contact form
├── ServiceCard.tsx         # Reusable service card
├── TradeCard.tsx           # Reusable trade card
└── Footer.tsx              # Dark footer

public/
├── heroes/                 # Hero slider images (to add)
├── trades/                 # Trade card images (to add)
└── software/               # Software logos (to add)

tailwind.config.ts          # Brand colors, typography, custom utilities
next.config.ts              # Image optimization
.env.local                  # Resend API key (local only)
EMAIL_SETUP.md              # Email configuration guide
```

---

## 🎨 Design System

### Colors
- **Primary Teal:** `#009CBD` (brand-teal)
- **Teal Hover:** `#007A9E` (brand-teal-dark)
- **Accent Gold:** `#F0B323` (brand-gold)
- **Dark Text:** `#333333` (neutral-dark)
- **Muted Text:** `#555555` (neutral-muted)
- **Light Background:** `#F9F9F9` (neutral-light)

### Typography
- **Headings:** Poppins (600, 700 weight)
- **Body:** Open Sans (400, 500, 600 weight)
- **Monospace:** Geist Mono (code)

### Spacing & Sizes
- `section-padding` = py-16 px-4
- `section-max-width` = max-w-7xl mx-auto
- Border radius: lg (12px), md (8px), sm (4px)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit `http://localhost:3000`

### Environment Setup
1. Copy `.env.local` and add your Resend API key (see EMAIL_SETUP.md)
2. Test contact form locally
3. Check terminal logs for email submissions

---

## 📧 Contact Form / Email Integration

Using **Resend** for transactional emails:

1. **Get API Key:** https://resend.com (free tier: 100 emails/day)
2. **Add to `.env.local`:** `RESEND_API_KEY=re_xxx...`
3. **Test Form:** Fill form and submit
4. **Check Email:** Should arrive within 30 seconds

**Details:**
- Endpoint: `POST /api/contact`
- Validation: Name (2+ chars), Email (valid), Subject (3+ chars), Message (10+ chars)
- Rate Limit: 5 requests/hour per IP
- Recipient: `info.brisksestimation@gmail.com` (configurable)

See `EMAIL_SETUP.md` for detailed setup.

---

## 🛠 Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint
```

---

## 📤 Deployment

### Netlify (Recommended)
1. Push code to GitHub
2. Import repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Add environment variable: `RESEND_API_KEY`
6. Deploy

### Other Hosting
1. Build: `npm run build`
2. Set environment variables
3. Deploy with Next.js runtime support
4. Ensure `RESEND_API_KEY` is available at runtime

---

## 🎯 Next Steps

### To Add Real Images
1. **Hero Slider:** Add 3 images to `public/heroes/`
   - Update `components/HeroSlider.tsx` with image URLs
   - Use `next/image` with proper sizing

2. **Trade Cards:** Add 18 images to `public/trades/`
   - Update `components/TradeCard.tsx` to use images
   - Optimize before uploading

3. **Software Logos:** Add 6 logos to `public/software/`
   - Update `components/SoftwareSection.tsx` with logo images

4. **OG Image:** Add `public/og-image.jpg` (1200x630px)
   - For social media sharing

### To Customize
- **Colors:** Edit `tailwind.config.ts`
- **Fonts:** Edit `app/layout.tsx` (Google Fonts imports)
- **Email Recipient:** Edit `app/api/contact/route.ts`
- **Text Content:** Edit individual component files in `components/`

---

## 📊 Performance Targets

- **Performance:** 90+
- **Accessibility:** 95+
- **Best Practices:** 90+
- **SEO:** 100

---

## 🔒 Security

- ✅ Rate limiting on contact form (5/hour/IP)
- ✅ Server-side validation (Zod schemas)
- ✅ Client-side validation (react-hook-form)
- ✅ Environment variables protected
- ✅ HTTPS recommended for production
- ✅ No hardcoded secrets

---

## 📝 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility CSS
- **Framer Motion** - Animations
- **react-hook-form** - Form state management
- **Zod** - Schema validation
- **Resend** - Transactional email
- **Lucide React** - Icons
- **shadcn/ui** - Component library

---

## 💡 Built with Care

Created for BrisksEstimating LLC - Professional Construction Estimating Services

# Brisksestimation
