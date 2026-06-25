# Stratovia Consulting

> A production-ready enterprise consulting firm website built with Next.js 16, Tailwind CSS, and Sanity CMS.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)
![Sanity](https://img.shields.io/badge/Sanity-CMS-f36458?style=flat-square&logo=sanity)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?style=flat-square&logo=vercel)

---

## Overview

Stratovia Consulting is a full-stack enterprise website for a fictional global management and technology consulting firm. The design and information architecture is inspired by leading consulting firms like McKinsey & Company and Bain & Company, while maintaining a unique brand identity.

The project demonstrates production-level front-end engineering, CMS integration, and modern deployment practices.

---

## Features

- **Full-screen hero slideshow** with Ken Burns zoom-out effect and auto-advancing slides
- **McKinsey/Bain-inspired design** — premium, minimal, enterprise-grade aesthetic
- **Sanity CMS** — editors can publish insights, case studies, capabilities, and more without touching code
- **ISR (Incremental Static Regeneration)** — content updates go live within 60 seconds of publishing, no redeploy needed
- **Live search** — searches across all insights, case studies, capabilities, and industries in real time
- **Preloader** — branded loading screen on first visit
- **Fully responsive** — optimized for mobile, tablet, and desktop
- **SEO optimized** — metadata, Open Graph tags, semantic HTML
- **Dark studio** — Sanity admin panel accessible at `/studio`
- **Webhook revalidation** — Sanity triggers ISR revalidation on publish via `/api/revalidate`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| CMS | Sanity.io |
| Animations | CSS keyframes + Framer Motion |
| Icons | Lucide React |
| Deployment | Vercel |
| Images | Unsplash (placeholder) |

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero slideshow, industries, capabilities, insights, case studies, leadership |
| `/about` | Company story, mission, values, global reach, leadership team |
| `/industries` | 7 industry sectors with challenges and approach |
| `/capabilities` | 6 service capabilities with deliverables |
| `/insights` | Thought leadership hub — Bain-style grid layout |
| `/insights/[id]` | Individual insight article |
| `/case-studies` | Alternating full-bleed section layout |
| `/case-studies/[id]` | Detailed case study with metrics |
| `/contact` | Enterprise contact form with office locations |
| `/studio` | Sanity CMS admin panel |

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Sanity.io](https://sanity.io) account and project

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/stratovia-consulting.git
cd stratovia-consulting/stratovia

# Install dependencies
npm install
```

### Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_WEBHOOK_SECRET=your_webhook_secret
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.
Open [http://localhost:3000/studio](http://localhost:3000/studio) to access the CMS.

---

## CMS Setup

### 1. Create a Sanity Project

Go to [sanity.io](https://sanity.io) → create a new project → copy your Project ID.

### 2. Add CORS Origin

Sanity dashboard → **API** → **CORS Origins** → Add `http://localhost:3000` with credentials enabled.

### 3. Content Types

The CMS manages the following content types:

- **Insights** — articles with rich body content, categories, featured flag, and cover image
- **Case Studies** — client stories with challenge, solution, implementation, results, and metrics
- **Leadership Team** — executive profiles with photos, bios, and expertise tags
- **Industries** — sector pages with challenges and approach
- **Capabilities** — service offerings with deliverables list

### 4. ISR Webhook (Production)

After deploying to Vercel, set up a Sanity webhook:

- URL: `https://your-domain.vercel.app/api/revalidate?secret=your_webhook_secret`
- Trigger: on document publish
- This updates the live site within seconds of any content change — no redeploy needed

---

## Project Structure

```
stratovia/
├── app/                    # Next.js App Router pages
│   ├── about/
│   ├── capabilities/
│   ├── case-studies/
│   ├── contact/
│   ├── industries/
│   ├── insights/
│   ├── studio/             # Sanity admin panel
│   └── api/revalidate/     # ISR webhook endpoint
├── components/
│   ├── home/               # Homepage sections
│   ├── layout/             # Navbar, Footer, Search
│   ├── pages/              # Page-specific components
│   └── shared/             # Reusable components
├── data/                   # Static fallback data
├── lib/
│   ├── sanity.ts           # Sanity client + fetch helper
│   └── queries.ts          # GROQ queries
├── sanity/
│   ├── sanity.config.ts    # Studio configuration
│   └── schemas/            # Content type definitions
├── public/                 # Static assets + favicon
└── types/                  # TypeScript interfaces
```

---

## Deployment

### Deploy to Vercel

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

Vercel auto-detects Next.js — no additional configuration needed.

### Add Production CORS

After deployment, add your Vercel URL to Sanity CORS origins:
- `https://your-project.vercel.app`

---

## Design Inspiration

- **McKinsey & Company** — information architecture, trust-building layout, enterprise feel
- **Bain & Company** — hero slideshow style, insight card grid, bottom tab navigation
- **Color palette** — Deep navy `#0d1830`, gold accent `#b8902f`, warm cream `#f7f6f2`
- **Typography** — Playfair Display (display/serif) + Inter (body)

---

## License

MIT — free to use as a portfolio project or starting point for client work.

---

Built by [faith](https://github.com/FAITH-ONYIBE)
