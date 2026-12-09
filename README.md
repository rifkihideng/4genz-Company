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
│   └── ui/                  # Reusable UI primitives
│       ├── loading-screen.tsx
│       ├── rocket-loader.tsx
│       ├── navbar.tsx
│       ├── mobile-bottom-nav.tsx
│       ├── not-found.tsx
│       ├── security-incident.tsx
│       ├── menu-toggle.tsx
│       └── skiper39.tsx
├── lib/                     # Utility functions
├── public/                  # Static assets
├── next.config.ts
└── package.json
```

## 🚀 Loading Screen

The homepage shows a fullscreen animated rocket loader on first load, built from `components/ui/loading-screen.tsx` and `components/ui/rocket-loader.tsx`.

Props available on `<LoadingScreen>`:

- `isLoading: boolean` — controls visibility
- `minDuration?: number` — minimum visible time (default `1500` ms) to avoid flashing
- `fadeDuration?: number` — fade-out duration (default `500` ms)
- `title?: string` — text under the rocket (default `4GENZ`)
- `description?: string` — tagline under the title (default `Membangun solusi digital untuk generasi berikutnya.`)

```tsx
import { LoadingScreen } from "@/components/ui/loading-screen";

<LoadingScreen
  isLoading={isLoading}
  minDuration={1500}
  title="4GENZ"
  description="Membangun solusi digital untuk generasi berikutnya."
/>;
```

## 📄 Product Requirements Document (PRD)

### 1. Ringkasan

Website company profile **4GENZ** — perusahaan teknologi independen — yang berfungsi sebagai etalase digital: memperkenalkan profil perusahaan, layanan, portofolio, galeri, dan wawasan, serta menyediakan kanal kontak dan formulir keluhan pelanggan.

### 2. Tujuan

- Meningkatkan kredibilitas dan visibilitas online 4GENZ.
- Menyediakan informasi lengkap tentang layanan dan profil perusahaan.
- Menjadi kanal resmi pengaduan/keluhan pelanggan.
- Mendukung SEO agar mudah ditemukan di mesin pencari.

### 3. Target Pengguna

- Calon klien yang mencari jasa pengembangan perangkat lunak/website.
- Klien eksisting yang ingin menyampaikan keluhan atau menghubungi tim.
- Kandidat mitra/kolaborator yang ingin mengenal 4GENZ.

### 4. Kebutuhan Fungsional

| ID | Fitur | Deskripsi |
|----|-------|-----------|
| F1 | Beranda (`/`) | Hero, tentang, layanan, pendekatan, portofolio, wawasan, FAQ, kontak |
| F2 | Profil perusahaan (`/company-profile`) | Visi, misi, nilai, dan tim |
| F3 | Galeri (`/galeri`) | Carousel dokumentasi |
| F4 | Wawasan (`/insights/[slug]`) | Artikel statis dengan `generateStaticParams` |
| F5 | Formulir keluhan (`/keluhan`) | Form validasi + submit ke `/api/keluhan` |
| F6 | Halaman 404 | `app/not-found.tsx` untuk URL tidak dikenal |
| F7 | Insiden keamanan (`/security-incident`) | Notice offline + langkah aman + `noindex` |
| F8 | Tema gelap/terang | Toggle + persist di `localStorage` |
| F9 | Navigasi responsif | Navbar atas (desktop) + bottom nav (mobile < 640px) |
| F10 | Loading screen | Animasi roket saat halaman pertama dibuka |

### 5. Kebutuhan Non-Fungsional

- **Performa:** animasi canvas hero ditunda setelah first paint; sprite dekoratif `fetchPriority=low`; gambar memakai `next/image`.
- **SEO:** metadata per halaman, Open Graph, Twitter card, title template `%s — 4GENZ`.
- **Aksesibilitas:** label form, atribut `aria-*`, `role="alert"`, dukungan keyboard, kontras warna.
- **Responsif:** mobile-first, mendukung safe-area iPhone (`viewportFit: cover`).
- **Keamanan:** halaman insiden tanpa detail teknis, `robots noindex`, kontak email terpusat.

### 6. Metrics Keberhasilan

- Halaman termuat < 3 detik (LCP) pada koneksi 4G.
- `npm run lint` dan `npx tsc --noEmit` lolos tanpa error.
- Semua route merespons status HTTP yang benar (200/404).
- Formulir keluhan berhasil mengirim dan menampilkan konfirmasi.

### 7. Di Luar Cakupan (Out of Scope)

- Backend penyimpanan keluhan (email/WhatsApp/database) — saat ini masih stub `console.log`.
- Autentikasi dan dashboard admin.
- Integrasi CMS untuk artikel.

## 📄 License

Private project. All rights reserved.
