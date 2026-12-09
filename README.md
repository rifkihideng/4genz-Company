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

- Fullscreen animated **rocket loading screen** on first page load
- Landing page with hero, about, services, approach, portfolio, insights, and contact sections
- Dedicated **Company Profile** page (`/company-profile`) with vision, mission, values, and team
- **Gallery** page (`/galeri`) with an interactive carousel
- **Insights / Blog** with dynamic post routes (`/insights/[slug]`)
- **Customer complaint form** (`/keluhan`) with validation + API route (`/api/keluhan`)
- Custom **404 page** and **security incident notice** (`/security-incident`)
- Reusable **navbar** + **mobile bottom nav** (fixed bottom nav below 640px)
- Dark / light **theme toggle**
- SEO metadata — Open Graph, Twitter cards, theme color, and per-page titles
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
│   ├── api/keluhan/         # Complaint form API route (POST)
│   ├── company-profile/     # Company Profile page
│   ├── components/          # Shared UI components
│   ├── galeri/              # Gallery page
│   ├── insights/            # Blog / Insights (dynamic routes)
│   ├── keluhan/             # Complaint form page
│   ├── security-incident/   # Security incident notice page
│   ├── lib/                 # Data (posts, etc.)
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx        # Custom 404 page
│   └── page.tsx             # Homepage
├── components/
│   ├── keluhan-form.tsx     # Complaint form (client component)
│   ├── prism-comet-preloader.tsx # Cinematic WebGL loading screen
│   ├── prism-comet-demo.tsx # Preloader showcase demo (loop mode)
│   └── ui/                  # Reusable UI primitives
│       ├── navbar.tsx
│       ├── mobile-bottom-nav.tsx
│       ├── not-found.tsx
│       ├── security-incident.tsx
│       ├── menu-toggle.tsx
│       └── skiper39.tsx
├── lib/                     # Utility functions + i18n
├── public/                  # Static assets
├── next.config.ts
└── package.json
```

## 🚀 Loading Screen

The homepage shows a cinematic WebGL preloader on first load, built from `components/prism-comet-preloader.tsx`. A single fragment shader drives the load progress through four effect passes (fractal curtains → polar ring → flame → comet) before a star-shaped portal reveals the page.

Props available on `<PrismCometPreloader>` (all optional):

- `children` — the page content revealed after loading
- `loop` — showcase mode that never reveals
- `progress` — real progress `0-100`; when omitted a simulated load runs
- `durationMs` — simulated load duration (default `6500`)
- `word` — wordmark under the portal (default `Prisma`)
- `caption` — caption under the wordmark
- `passes` — screen-reader labels for each pass
- `palette` — `{ background, blue, violet, magenta, cyan, gold }` hex colors
- `intensity`, `speed`, `quality`, `grid`, `hud`, `grain`, `fontFamily`, `height`, `onComplete`, `className`

```tsx
import PrismCometPreloader from "@/components/prism-comet-preloader";

<PrismCometPreloader
  word="4GENZ"
  caption="Membangun solusi digital untuk generasi berikutnya."
  durationMs={3200}
>
  <YourPage />
</PrismCometPreloader>;
```

A showcase demo is available at `/prism-demo` (`components/prism-comet-demo.tsx`).

## 📄 Dokumentasi

Lihat [PRD.md](./PRD.md) untuk Product Requirements Document.

## 📄 License

Private project. All rights reserved.
