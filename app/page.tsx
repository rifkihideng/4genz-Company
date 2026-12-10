"use client";

import { useId } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2, Globe2, Layers3 } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedHeroBackground from "./components/AnimatedHeroBackground";
import Footer from "./components/Footer";
import Reveal from "./components/Reveal";
import Testimonials from "./components/Testimonials";
import Typewriter from "./components/Typewriter";
import { Navbar } from "@/components/ui/navbar";
import { useI18n } from "@/lib/i18n";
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
    titleKey: "services.1.title",
    descriptionKey: "services.1.desc",
    icon: Code2,
  },
  {
    number: "02",
    titleKey: "services.2.title",
    descriptionKey: "services.2.desc",
    icon: Globe2,
  },
  {
    number: "03",
    titleKey: "services.3.title",
    descriptionKey: "services.3.desc",
    icon: Layers3,
  },
];

const faqs = [
  { questionKey: "faq.1.q", answerKey: "faq.1.a" },
  { questionKey: "faq.2.q", answerKey: "faq.2.a" },
  { questionKey: "faq.3.q", answerKey: "faq.3.a" },
  { questionKey: "faq.4.q", answerKey: "faq.4.a" },
];

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Berapa biaya sebuah proyek?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Setiap proyek berbeda. Biaya tergantung pada cakupan, fitur, dan tenggat waktu. Setelah panggilan penjajakan singkat, kami akan mengirimkan estimasi yang jelas tanpa biaya tersembunyi.",
          },
        },
        {
          "@type": "Question",
          name: "Bagaimana proses kerjanya?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kami mulai dengan percakapan untuk memahami tujuan Anda, lalu lanjut ke desain, pengembangan, pengujian, dan peluncuran. Anda akan mendapat pembaruan rutin di setiap tahap.",
          },
        },
        {
          "@type": "Question",
          name: "Berapa lama pengerjaan proyek?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Landing page sederhana bisa selesai 1–2 minggu, sedangkan aplikasi web yang lebih besar biasanya 1–3 bulan. Kami akan menyepakati tenggat waktu yang realistis sebelum memulai.",
          },
        },
        {
          "@type": "Question",
          name: "Apakah ada dukungan setelah peluncuran?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ya. Kami menyediakan paket pemeliharaan dan dukungan berkelanjutan agar produk Anda tetap aman, terbarui, dan berjalan lancar setelah diluncurkan.",
          },
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Layanan 4GENZ",
      itemListElement: [
        {
          "@type": "Service",
          position: 1,
          name: "Pengembangan Perangkat Lunak",
          description:
            "Solusi perangkat lunak andal yang dirancang sesuai kebutuhan dan tujuan bisnis Anda.",
          provider: { "@type": "Organization", name: "4GENZ" },
        },
        {
          "@type": "Service",
          position: 2,
          name: "Pengembangan Website",
          description:
            "Website modern dan responsif yang menghubungkan brand dengan audiensnya.",
          provider: { "@type": "Organization", name: "4GENZ" },
        },
        {
          "@type": "Service",
          position: 3,
          name: "Solusi Digital",
          description:
            "Pengalaman digital praktis yang mengubah tantangan kompleks menjadi peluang.",
          provider: { "@type": "Organization", name: "4GENZ" },
        },
      ],
    },
  ],
};

export default function Home() {
  const { t, lang } = useI18n();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative flex min-h-screen w-full items-center overflow-hidden">
        {/* Background video */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/background%20layer.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onEnded={(e) => {
              e.currentTarget.currentTime = 0;
              void e.currentTarget.play();
            }}
          />
        </div>

        <AnimatedHeroBackground />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl"
        >
          <p className="mb-8 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:mb-9 sm:text-xs sm:tracking-[0.25em]">
            <Typewriter text={t("hero.badge")} speed={70} delay={300} />
          </p>

          <h1 className="text-[clamp(1.6rem,7.5vw,7.5rem)] font-semibold leading-[1.12] text-white">
            {t("hero.line1")}
            <br />
            {t("hero.line2")}
            <br />
            <span className="text-[#C9A87C]">{t("hero.line3")}</span>
          </h1>

          <div className="mt-9 flex flex-col justify-between gap-7 sm:mt-12 sm:gap-8 md:flex-row md:items-end">
            <p className="max-w-md text-sm leading-8 text-neutral-200/90 sm:text-base sm:leading-9">
              {t("hero.desc")}
            </p>

            <a
              href="#about"
              className="flex w-fit items-center gap-3 text-sm font-semibold text-white transition hover:text-[#C9A87C]"
            >
              {t("hero.cta")} <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>
        </div>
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
              {t("about.label")}
            </p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              {t("about.title")}
            </h2>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              {t("about.desc")}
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
            {t("services.label")}
          </p>

          <h2 className="mb-12 text-4xl font-semibold leading-tight sm:mb-16 sm:text-5xl md:text-7xl">
            {t("services.title")}
          </h2>

          <div className="border-t border-black/15 dark:border-white/15">
            {services.map((service, i) => {
              const Icon = service.icon;

              return (
                <Reveal key={service.number} delay={i * 0.06}>
                  <div className="grid gap-4 border-b border-black/15 py-8 dark:border-white/15 sm:gap-5 sm:py-10 md:grid-cols-[70px_1fr_1fr_40px] md:items-center">
                    <span className="text-sm text-neutral-400">
                      {service.number}
                    </span>

                    <h3 className="text-xl font-medium tracking-tight sm:text-2xl md:text-3xl">
                      {t(service.titleKey)}
                    </h3>

                    <p className="max-w-sm text-sm leading-8 text-neutral-500 dark:text-neutral-400">
                      {t(service.descriptionKey)}
                    </p>

                    <Icon className="text-[#C9A87C]" size={22} />
                  </div>
                </Reveal>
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
              {t("approach.label")}
            </p>

            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              {t("approach.title")}
            </h2>
          </div>

          <div className="border-l-2 border-[#C9A87C] pl-6 sm:pl-7">
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              {t("approach.desc")}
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
            {t("portfolio.label")}
          </p>

          <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-7xl">
            {t("portfolio.title")}
          </h2>

          <div className="mt-10 grid gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2">
            <Reveal delay={0}>
              <div className="flex aspect-[5/4] flex-col justify-between bg-[#242A3A] p-6 text-white sm:p-8">
                <span className="text-[10px] uppercase tracking-widest text-white/50 sm:text-xs">
                  {t("portfolio.item1.tag")}
                </span>
                <p className="text-2xl font-medium sm:text-3xl">
                  {t("portfolio.item1.title")}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="flex aspect-[5/4] flex-col justify-between bg-[#30352E] p-6 text-white sm:p-8">
                <span className="text-[10px] uppercase tracking-widest text-white/50 sm:text-xs">
                  {t("portfolio.item2.tag")}
                </span>
                <p className="text-2xl font-medium sm:text-3xl">
                  {t("portfolio.item2.title")}
                </p>
              </div>
            </Reveal>
          </div>

          <p className="mt-5 text-xs text-neutral-400 dark:text-neutral-500">
            {t("portfolio.placeholder")}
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
            {t("insights.label")}
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              {t("insights.title")}
            </h2>
            <a
              href="#contact"
              className="flex w-fit items-center gap-2 text-sm font-semibold transition hover:text-[#C9A87C]"
            >
              {t("insights.cta")} <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:mt-16 sm:gap-5 md:grid-cols-2 lg:gap-6">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-3xl border border-black/10 p-4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A87C]/40 hover:shadow-xl dark:border-white/10 dark:hover:shadow-black/40 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C]">
                      {lang === "id" ? post.category : post.categoryEn}
                    </span>
                    <span className="text-xs text-neutral-400">{post.date}</span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold leading-snug sm:text-2xl">
                    {lang === "id" ? post.title : post.titleEn}
                  </h3>

                  <a
                    href={`/insights/${post.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-semibold transition hover:text-[#C9A87C] sm:text-sm"
                  >
                    {t("insights.readMore")}{" "}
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
            {t("contact.label")}
          </p>

          <h2 className="max-w-5xl text-[clamp(1.7rem,7.5vw,8rem)] font-semibold leading-[1.12]">
            {t("contact.line1")}
            <br />
            {t("contact.line2")}
            <span className="text-[#C9A87C]"> {t("contact.line3")}</span>
          </h2>

          <a
            href="mailto:4genz.technology@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#C9A87C] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#B08D57] sm:mt-12 sm:px-7 sm:py-5"
          >
            {t("contact.cta")} <ArrowUpRight size={18} />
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
              {t("faq.label")}
            </p>

            <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              {t("faq.title")}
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

            <div className="border-y border-black/10 dark:border-white/10">
              {faqs.map((faq, i) => (
                <Reveal
                  key={faq.questionKey}
                  delay={i * 0.04}
                  className="border-b border-black/10 py-6 last:border-b-0 dark:border-white/10"
                >
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium sm:text-xl">
                      {t(faq.questionKey)}
                      <span className="text-2xl text-[#C9A87C] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 max-w-2xl text-sm leading-8 text-neutral-500 dark:text-neutral-400 sm:text-base">
                      {t(faq.answerKey)}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionCurve from="card" to="main" />

      {/* CTA */}
      <section className="px-5 py-20 text-center sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            {t("cta.label")}
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            {t("cta.title")}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-neutral-500 dark:text-neutral-400 sm:text-base">
            {t("cta.desc")}
          </p>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#C9A87C] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B08D57]"
          >
            {t("cta.button")} <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
