<p align="center">
  <img src="./public/logo-4genz.jpeg" alt="4GENZ logo" width="140" />
</p>

<h1 align="center">4GENZ — Company Profile</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-15-EA4C89?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/GSAP-3-88CE02?style=for-the-badge&logo=greensock&logoColor=white" alt="GSAP" />
</p>

Company profile website for **4GENZ**, an independent technology company. Built with modern web technologies and a clean, responsive design.

## ✨ Features

- Landing page (`/`) with fullscreen hero, background video, about, services, approach, portfolio, insights, testimonials, contact, and FAQ
- **Bilingual ID/EN** with a language toggle (client-side dictionary in `lib/i18n.tsx`)
- Dedicated **Company Profile** page (`/company-profile`) with vision, mission, values, team, and background video
- **Gallery** page (`/galeri`) with an interactive carousel
- **Insights / Blog** with dynamic post routes (`/insights/[slug]`)
- **Customer complaint form** (`/keluhan`) with validation + API route (`/api/keluhan`)
- Custom **404 page** and **security incident notice** (`/security-incident`, `noindex`)
- Reusable **navbar** + **mobile bottom nav** (fixed bottom nav below 640px)
- Dark / light **theme toggle** persisted to `localStorage`
- SEO & PWA — per-page metadata, canonical URLs, Open Graph/Twitter cards with a 1200×630 OG image, JSON-LD (`Organization`, `WebSite`, `FAQPage`, `Service`, `Article`, `BreadcrumbList`), `sitemap.xml`, `robots.txt`, and a web app manifest
- Smooth animations with Framer Motion & GSAP
- Fully responsive and accessible

## 🛠 Tech Stack

| Area       | Technology                         |
| ---------- | ---------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack) |
| Language   | TypeScript                         |
| Styling    | Tailwind CSS 4                     |
| Animation  | Framer Motion, GSAP                |
| Icons      | lucide-react                       |
| Runtime    | React 19                           |

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18+ (or newer)

### Installation

```bash
git clone https://github.com/rifkihideng/4genz-Company.git
cd 4genz-Company
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### Production Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## 📁 Project Structure

```
.
├── app/
│   ├── api/keluhan/            # Complaint form API route (POST)
│   ├── company-profile/        # Company Profile page
│   ├── components/             # Page-scoped components (hero bg, footer, reveal…)
│   ├── demo/                   # CurvedLine demo page (noindex)
│   ├── galeri/                 # Gallery page
│   ├── insights/[slug]/        # Blog / Insights (dynamic routes)
│   ├── keluhan/                # Complaint form page
│   ├── security-incident/      # Security incident notice page (noindex)
│   ├── lib/                    # Blog post data
│   ├── globals.css
│   ├── icon.jpeg               # Favicon (file convention)
│   ├── layout.tsx              # Root layout + metadata + JSON-LD
│   ├── manifest.ts             # PWA manifest
│   ├── not-found.tsx           # Custom 404 page
│   ├── page.tsx                # Homepage
│   ├── robots.ts               # robots.txt
│   └── sitemap.ts              # sitemap.xml
├── components/
│   ├── demo.tsx                # CurvedLine demo UI
│   ├── keluhan-form.tsx        # Complaint form (client component)
│   └── ui/                     # Reusable UI primitives
│       ├── navbar.tsx
│       ├── mobile-bottom-nav.tsx
│       ├── language-toggle.tsx
│       ├── menu-toggle.tsx
│       ├── not-found.tsx
│       ├── security-incident.tsx
│       ├── curved-line.tsx
│       └── skiper39.tsx
├── lib/                        # i18n dictionary, site config, utils
│   ├── i18n.tsx
│   ├── site.ts
│   └── utils.ts
├── public/                     # Static assets (logo, OG image, icons, videos)
├── next.config.ts
└── package.json
```

## SEO & PWA

- **Metadata:** per-page `title`/`description` using the `%s — 4GENZ` template, canonical URLs, and Open Graph / Twitter cards.
- **OG image:** static 1200×630 image at `/og-image.png`.
- **Structured data (JSON-LD):** `Organization` and `WebSite` globally; `FAQPage` + `Service` on the homepage; `Article` + `BreadcrumbList` on insight posts.
- **Crawl & discovery:** `sitemap.xml` (`/sitemap.xml`), `robots.txt`, and `noindex` on internal pages (`/demo`, `/security-incident`).
- **PWA:** `manifest.ts` with 192×192 / 512×512 PNG icons (`/icon-192.png`, `/icon-512.png`).

## 📄 Dokumentasi

Lihat [PRD.md](./PRD.md) untuk Product Requirements Document.

## 📄 License

Private project. All rights reserved.
