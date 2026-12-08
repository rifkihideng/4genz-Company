# 4GENZ — Company Profile

Company profile website for **4GENZ**, an independent technology company. Built with modern web technologies and a clean, responsive design.

## ✨ Features

- Landing page with hero, about, services, approach, portfolio, insights, and contact sections
- Dedicated **Company Profile** page with vision, mission, values, and team
- **Gallery** page (`/galeri`) to showcase work
- **Insights / Blog** with dynamic post routes (`/insights/[slug]`)
- Dark / light **theme toggle**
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
│   ├── company-profile/   # Company Profile page
│   ├── components/        # Shared UI components
│   ├── galeri/            # Gallery page
│   ├── insights/          # Blog / Insights (dynamic routes)
│   ├── lib/               # Data (posts, etc.)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx           # Homepage
├── components/ui/         # Reusable UI primitives
├── lib/                   # Utility functions
├── public/                # Static assets
├── next.config.ts
└── package.json
```

## 📄 License

Private project. All rights reserved.
