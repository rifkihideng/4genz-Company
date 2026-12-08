"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import ThemeToggle from "../components/ThemeToggle";
import { MenuToggle } from "@/components/ui/menu-toggle";

type CurveColor = "main" | "card" | "dark";

function SectionCurve({ from, to }: { from: CurveColor; to: CurveColor }) {
  const gradientId = useId();
  const fromColor = `var(--surface-${from})`;
  const toColor = `var(--surface-${to})`;

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-[0]"
      style={{ backgroundColor: fromColor }}
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="block h-14 w-full sm:h-20 lg:h-24"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: toColor, stopOpacity: 0 }} />
            <stop offset="100%" style={{ stopColor: toColor, stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <path
          d="M0,80 C240,136 480,24 720,80 C960,136 1200,24 1440,80 L1440,160 L0,160 Z"
          style={{ fill: `url(#${gradientId})` }}
        />
        <path
          d="M0,80 C240,136 480,24 720,80 C960,136 1200,24 1440,80"
          style={{
            fill: "none",
            stroke: "#C9A87C",
            strokeOpacity: 0.4,
            strokeWidth: 2,
          }}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

const navigation = [
  { label: "Tentang", href: "/company-profile" },
  { label: "Layanan", href: "/#services" },
  { label: "Portofolio", href: "/#portfolio" },
  { label: "Galeri", href: "/galeri" },
  { label: "FAQ", href: "/#faq" },
  { label: "Kontak", href: "/#contact" },
];

const slides = [
  {
    title: "Dokumentasi 01",
    caption: "Suasana kerja tim saat sesi pengembangan produk.",
    gradient: "from-[#242A3A] to-[#3A445C]",
  },
  {
    title: "Dokumentasi 02",
    caption: "Diskusi desain dan riset pengalaman pengguna.",
    gradient: "from-[#30352E] to-[#4A5540]",
  },
  {
    title: "Dokumentasi 03",
    caption: "Sesi kolaborasi lintas tim di studio 4GENZ.",
    gradient: "from-[#4A3B32] to-[#6B5648]",
  },
  {
    title: "Dokumentasi 04",
    caption: "Demo produk bersama mitra dan klien.",
    gradient: "from-[#2E3A4A] to-[#4A5F7A]",
  },
  {
    title: "Dokumentasi 05",
    caption: "Merayakan peluncuran proyek bersama tim.",
    gradient: "from-[#3A2E4A] to-[#5A4A6B]",
  },
];

export default function GalleryPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F8F8F6]/95 backdrop-blur dark:border-white/10 dark:bg-[#0B0B0F]/95">
        <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
          <Link href="/" className="text-2xl font-black tracking-[-0.08em]">
            4GENZ<span className="text-[#C9A87C]">.</span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-9 text-sm text-neutral-600 dark:text-neutral-300 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`transition hover:text-[#C9A87C] ${
                  item.href === "/galeri" ? "text-[#C9A87C]" : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="hidden rounded-full bg-[#171717] px-4 py-3 text-xs text-white transition hover:bg-[#C9A87C] dark:bg-[#C9A87C] dark:hover:bg-[#B08D57] sm:inline-flex sm:px-5 sm:text-sm"
            >
              Hubungi Kami
              <ArrowUpRight className="ml-2 inline" size={15} />
            </Link>

            {/* MOBILE MENU BUTTON */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10 md:hidden">
              <MenuToggle
                open={menuOpen}
                onOpenChange={setMenuOpen}
                className="size-6"
                aria-label="Buka/tutup menu navigasi"
                aria-expanded={menuOpen}
              />
            </div>
          </div>
        </nav>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="border-t border-black/10 bg-[#F8F8F6] px-6 py-6 dark:border-white/10 dark:bg-[#0B0B0F] md:hidden">
            <div className="flex flex-col gap-6 text-sm font-medium">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="transition hover:text-[#C9A87C]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* PAGE HEADER */}
      <section className="bg-white px-5 py-16 dark:bg-[#14141A] sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            Galeri / Dokumentasi
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">
            Momen di balik layar 4GENZ.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
            Sekilas dokumentasi kegiatan tim kami — dari sesi kerja hingga
            peluncuran proyek. Foto-foto di bawah masih placeholder dan bisa
            diganti dengan dokumentasi asli.
          </p>
        </Reveal>
      </section>

      <SectionCurve from="card" to="main" />

      {/* CAROUSEL */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-[1280px]">
          <div
            className="group relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/10"
            role="region"
            aria-roledescription="carousel"
            aria-label="Galeri dokumentasi 4GENZ"
          >
            <div className="relative aspect-[16/9] w-full sm:aspect-[16/8]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 48 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -48 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br ${slides[index].gradient} p-6 text-white sm:p-10`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                    <Camera size={24} />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60 sm:text-xs">
                      {slides[index].title}
                    </p>
                    <p className="mt-3 max-w-xl text-xl font-medium leading-snug sm:text-3xl">
                      {slides[index].caption}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Prev / Next */}
            <button
              type="button"
              onClick={prev}
              aria-label="Slide sebelumnya"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition hover:bg-black/50 sm:left-6"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Slide berikutnya"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition hover:bg-black/50 sm:right-6"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Dots + counter */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ke slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-8 bg-[#C9A87C]"
                      : "w-2 bg-black/15 hover:bg-black/30 dark:bg-white/20 dark:hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <p className="text-sm text-neutral-400">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </p>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
