"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Compass,
  Palette,
} from "lucide-react";
import { motion } from "framer-motion";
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

const values = ["Inovasi", "Kolaborasi", "Integritas", "Dampak"];

const team = [
  {
    role: "Teknik",
    desc: "Membangun perangkat lunak andal dan skalabel dengan kode yang bersih dan mudah dirawat.",
    icon: Code2,
  },
  {
    role: "Desain",
    desc: "Merancang antarmuka yang sederhana, mudah digunakan, dan menyenangkan.",
    icon: Palette,
  },
  {
    role: "Strategi",
    desc: "Mengubah tujuan bisnis menjadi rencana produk yang jelas dan dapat dieksekusi.",
    icon: Compass,
  },
];

export default function CompanyProfilePage() {
  const [menuOpen, setMenuOpen] = useState(false);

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
                  item.href === "/company-profile" ? "text-[#C9A87C]" : ""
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
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">
            Generasi baru pemikir, pembangun, dan pemecah masalah.
          </h1>
        </Reveal>
      </section>

      <SectionCurve from="card" to="main" />

      {/* COMPANY PROFILE CONTENT */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-start md:gap-16">
            {/* Logo + identity */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="rounded-3xl border border-black/10 bg-white p-8 text-center dark:border-white/10 dark:bg-[#14141A] sm:p-10"
            >
              <Image
                src="/logo-4genz.jpeg"
                alt="4GENZ TEAM logo"
                width={200}
                height={200}
                className="mx-auto h-40 w-40 rounded-full border border-black/10 object-cover dark:border-white/10 sm:h-48 sm:w-48"
              />
              <p className="mt-8 text-3xl font-black tracking-[-0.08em]">
                4GENZ<span className="text-[#C9A87C]">.</span>
              </p>
              <div className="mt-3 flex items-center justify-center gap-3">
                <span className="h-px w-7 bg-[#C9A87C]" />
                <span className="text-xs font-semibold tracking-[0.35em] text-neutral-500 dark:text-neutral-400">
                  TEAM
                </span>
                <span className="h-px w-7 bg-[#C9A87C]" />
              </div>
              <p className="mt-6 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                Perusahaan Teknologi Independen
              </p>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
                4GENZ adalah tim kecil yang terdiri dari developer dan desainer.
                Kami membangun perangkat lunak dan website dengan pendekatan
                sederhana: dengarkan dulu, jaga agar tetap jelas, dan hasilkan
                karya yang benar-benar digunakan. Tanpa istilah berlebihan —
                hanya produk yang jujur dan bermanfaat.
              </p>

              <div className="mt-12 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/10 p-7 dark:border-white/10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C]">
                    Visi
                  </p>
                  <p className="mt-4 text-sm leading-8 text-neutral-600 dark:text-neutral-300">
                    Membangun teknologi yang memberdayakan generasi berikutnya
                    untuk mewujudkan ide menjadi kenyataan.
                  </p>
                </div>

                <div className="rounded-2xl border border-black/10 p-7 dark:border-white/10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C]">
                    Misi
                  </p>
                  <p className="mt-4 text-sm leading-8 text-neutral-600 dark:text-neutral-300">
                    Menghadirkan solusi digital yang bermakna melalui
                    teknologi, kreativitas, dan kolaborasi.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {values.map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-medium text-neutral-600 dark:border-white/10 dark:bg-[#14141A] dark:text-neutral-300"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <SectionCurve from="main" to="card" />

      {/* TEAM */}
      <section className="bg-white px-5 py-20 dark:bg-[#14141A] sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            Tim Kami
          </p>

          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-16">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Orang-orang di balik 4GENZ.
            </h2>
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              Tim lintas fungsi yang terdiri dari engineer, desainer, dan
              pemecah masalah yang peduli pada pekerjaan — dan orang-orang yang
              kami layani.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-3">
            {team.map((member, i) => {
              const Icon = member.icon;

              return (
                <Reveal key={member.role} delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-3xl border border-black/10 p-7 dark:border-white/10 sm:p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C9A87C]/10">
                      <Icon className="text-[#C9A87C]" size={22} />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold sm:text-2xl">
                      {member.role}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                      {member.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
