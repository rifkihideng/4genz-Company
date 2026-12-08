"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2, Globe2, Layers3 } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedHeroBackground from "./components/AnimatedHeroBackground";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import Testimonials from "./components/Testimonials";
import Typewriter from "./components/Typewriter";
import ThemeToggle from "./components/ThemeToggle";
import { MenuToggle } from "@/components/ui/menu-toggle";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { posts } from "@/app/lib/posts";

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

const services = [
  {
    number: "01",
    title: "Pengembangan Perangkat Lunak",
    description:
      "Solusi perangkat lunak andal yang dirancang sesuai kebutuhan dan tujuan bisnis Anda.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Pengembangan Website",
    description:
      "Website modern dan responsif yang menghubungkan brand dengan audiensnya.",
    icon: Globe2,
  },
  {
    number: "03",
    title: "Solusi Digital",
    description:
      "Pengalaman digital praktis yang mengubah tantangan kompleks menjadi peluang.",
    icon: Layers3,
  },
];

const navigation = [
  { label: "Tentang", href: "/company-profile" },
  { label: "Layanan", href: "#services" },
  { label: "Portofolio", href: "#portfolio" },
  { label: "Galeri", href: "/galeri" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#contact" },
];



const faqs = [
  {
    question: "Berapa biaya sebuah proyek?",
    answer:
      "Setiap proyek berbeda. Biaya tergantung pada cakupan, fitur, dan tenggat waktu. Setelah panggilan penjajakan singkat, kami akan mengirimkan estimasi yang jelas tanpa biaya tersembunyi.",
  },
  {
    question: "Bagaimana proses kerjanya?",
    answer:
      "Kami mulai dengan percakapan untuk memahami tujuan Anda, lalu lanjut ke desain, pengembangan, pengujian, dan peluncuran. Anda akan mendapat pembaruan rutin di setiap tahap.",
  },
  {
    question: "Berapa lama pengerjaan proyek?",
    answer:
      "Landing page sederhana bisa selesai 1–2 minggu, sedangkan aplikasi web yang lebih besar biasanya 1–3 bulan. Kami akan menyepakati tenggat waktu yang realistis sebelum memulai.",
  },
  {
    question: "Apakah ada dukungan setelah peluncuran?",
    answer:
      "Ya. Kami menyediakan paket pemeliharaan dan dukungan berkelanjutan agar produk Anda tetap aman, terbarui, dan berjalan lancar setelah diluncurkan.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Tampilkan loader hanya saat halaman pertama kali dimuat.
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F8F8F6]/95 backdrop-blur dark:border-white/10 dark:bg-[#0B0B0F]/95">
        <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
          <a href="#" className="text-2xl font-black tracking-[-0.08em]">
            4GENZ<span className="text-[#C9A87C]">.</span>
          </a>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-9 text-sm text-neutral-600 dark:text-neutral-300 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="transition hover:text-[#C9A87C]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#contact"
              className="hidden rounded-full bg-[#171717] px-4 py-3 text-xs text-white transition hover:bg-[#C9A87C] dark:bg-[#C9A87C] dark:hover:bg-[#B08D57] sm:inline-flex sm:px-5 sm:text-sm"
            >
              Hubungi Kami
              <ArrowUpRight className="ml-2 inline" size={15} />
            </a>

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
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="transition hover:text-[#C9A87C]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative mx-auto flex min-h-[620px] max-w-[1280px] items-center overflow-hidden px-5 py-20 sm:min-h-[680px] sm:px-8 sm:py-24 lg:px-10">
        <AnimatedHeroBackground />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-5xl"
        >
          <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:mb-9 sm:text-xs sm:tracking-[0.25em]">
            <Typewriter text="Perusahaan Teknologi Independen" speed={70} delay={300} />
          </p>

          <h1 className="text-[clamp(2.7rem,7.5vw,7.5rem)] font-semibold leading-[1.12]">
            Membangun solusi
            <br />
            digital untuk
            <br />
            <span className="text-[#C9A87C]">generasi berikutnya.</span>
          </h1>

          <div className="mt-9 flex flex-col justify-between gap-7 sm:mt-12 sm:gap-8 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-8 text-neutral-500 dark:text-neutral-400 sm:text-base sm:leading-9">
              Kami mengubah ide menjadi pengalaman digital yang bermakna
              melalui teknologi, kreativitas, dan kolaborasi.
            </p>

            <a
              href="#about"
              className="flex w-fit items-center gap-3 text-sm font-semibold transition hover:text-[#C9A87C]"
            >
              Jelajahi 4GENZ <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>
      </section>

      <SectionCurve from="main" to="card" />

      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-20 bg-white px-5 py-20 dark:bg-[#14141A] sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <Reveal className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-2 md:gap-12">
          <div>
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
              01 / Tentang Kami
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Teknologi dengan perspektif yang berbeda.
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              4GENZ adalah perusahaan teknologi yang digerakkan oleh generasi
              baru pemikir dan pembangun. Kami percaya teknologi harus membuat
              segalanya lebih sederhana, menciptakan peluang, dan menghidupkan
              ide.
            </p>
          </div>
        </Reveal>
      </section>

      <SectionCurve from="card" to="main" />

      {/* SERVICES */}
      <section
        id="services"
        className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            02 / Layanan Kami
          </p>

          <h2 className="mb-12 text-4xl font-semibold leading-tight sm:mb-16 sm:text-5xl md:text-7xl">
            Layanan kami.
          </h2>

          <div className="border-t border-black/15 dark:border-white/15">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.number}
                  className="grid gap-4 border-b border-black/15 py-8 dark:border-white/15 sm:gap-5 sm:py-10 md:grid-cols-[70px_1fr_1fr_40px] md:items-center"
                >
                  <span className="text-sm text-neutral-400">
                    {service.number}
                  </span>

                  <h3 className="text-xl font-medium tracking-tight sm:text-2xl md:text-3xl">
                    {service.title}
                  </h3>

                  <p className="max-w-sm text-sm leading-8 text-neutral-500 dark:text-neutral-400">
                    {service.description}
                  </p>

                  <Icon className="text-[#C9A87C]" size={22} />
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      <SectionCurve from="main" to="card" />

      {/* OUR APPROACH */}
      <section className="bg-white px-5 py-20 dark:bg-[#14141A] sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto grid max-w-[1280px] gap-10 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
              03 / Pendekatan Kami
            </p>

            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Dari ide menuju dampak yang berarti.
            </h2>
          </div>

          <div className="border-l-2 border-[#C9A87C] pl-6 sm:pl-7">
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              Setiap solusi hebat dimulai dari pemahaman. Kami bekerja secara
              kolaboratif, mengeksplorasi kemungkinan, dan membangun pengalaman
              digital dengan tujuan yang jelas.
            </p>
          </div>
        </Reveal>
      </section>

      <SectionCurve from="card" to="main" />

      {/* PORTFOLIO */}
      <section
        id="portfolio"
        className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            04 / Karya Pilihan
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-7xl">
            Ide menjadi pengalaman nyata.
          </h2>

          <div className="mt-10 grid gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2">
            <Reveal delay={0}>
              <div className="flex aspect-[5/4] flex-col justify-between bg-[#242A3A] p-6 text-white sm:p-8">
                <span className="text-[10px] uppercase tracking-widest text-white/50 sm:text-xs">
                  Tampilan Proyek / 01
                </span>
                <p className="text-2xl font-medium sm:text-3xl">
                  Kemungkinan kreatif.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex aspect-[5/4] flex-col justify-between bg-[#30352E] p-6 text-white sm:p-8">
                <span className="text-[10px] uppercase tracking-widest text-white/50 sm:text-xs">
                  Tampilan Proyek / 02
                </span>
                <p className="text-2xl font-medium sm:text-3xl">
                  Dirancang untuk dampak.
                </p>
              </div>
            </Reveal>
          </div>

          <p className="mt-5 text-xs text-neutral-400 dark:text-neutral-500">
            Pratinjau proyek masih placeholder.
          </p>
        </Reveal>
      </section>

      <SectionCurve from="main" to="card" />

      {/* INSIGHTS */}
      <section
        id="insights"
        className="scroll-mt-20 bg-white px-5 py-20 dark:bg-[#14141A] sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            05 / Wawasan
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Pemikiran & wawasan.
            </h2>
            <a
              href="#contact"
              className="flex w-fit items-center gap-2 text-sm font-semibold transition hover:text-[#C9A87C]"
            >
              Hubungi kami <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-3xl border border-black/10 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A87C]/40 hover:shadow-xl dark:border-white/10 dark:hover:shadow-black/40 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C]">
                      {post.category}
                    </span>
                    <span className="text-xs text-neutral-400">{post.date}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
                    {post.title}
                  </h3>

                  <a
                    href={`/insights/${post.slug}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold transition hover:text-[#C9A87C]"
                  >
                    Baca selengkapnya{" "}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <SectionCurve from="card" to="main" />

      <Testimonials />

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
      >
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            06 / Kontak
          </p>

          <h2 className="max-w-5xl text-[clamp(3rem,7.5vw,8rem)] font-semibold leading-[1.12]">
            Punya ide?
            <br />
            Mari kita wujudkan
            <span className="text-[#C9A87C]"> bersama.</span>
          </h2>

          <a
            href="mailto:4genz.technology@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#C9A87C] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#B08D57] sm:mt-12 sm:px-7 sm:py-5"
          >
            Hubungi kami <ArrowUpRight size={18} />
          </a>

          <p className="mt-4 text-xs text-neutral-400">
            4genz.technology@gmail.com
          </p>
        </Reveal>
      </section>

      <SectionCurve from="main" to="card" />

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 bg-white px-5 py-20 dark:bg-[#14141A] sm:px-8 sm:py-24 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
              07 / FAQ
            </p>

            <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Pertanyaan yang sering diajukan.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
            <Reveal delay={0.1} className="flex justify-center lg:justify-start">
              <Image
                src="/logo-4genz.jpeg"
                alt="4GENZ TEAM logo"
                width={320}
                height={320}
                className="h-56 w-56 rounded-full border border-black/10 object-cover dark:border-white/10 sm:h-64 sm:w-64 lg:h-72 lg:w-72"
              />
            </Reveal>

            <Reveal delay={0.15}>
              <div className="divide-y divide-black/10 border-y border-black/10 dark:divide-white/10 dark:border-white/10">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium sm:text-xl">
                      {faq.question}
                      <span className="text-2xl text-[#C9A87C] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 max-w-2xl text-sm leading-8 text-neutral-500 dark:text-neutral-400 sm:text-base">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SectionCurve from="card" to="main" />

      {/* CTA */}
      <section className="px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            Mari berkolaborasi
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            Siap membangun sesuatu bersama?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-neutral-500 dark:text-neutral-400 sm:text-base">
            Ceritakan ide Anda dan kami bantu wujudkan menjadi produk digital
            yang nyata.
          </p>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#C9A87C] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B08D57]"
          >
            Mulai proyek <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </section>

      <Footer />

      <LoadingScreen isLoading={isLoading} minDuration={1500} />
    </main>
  );
}
