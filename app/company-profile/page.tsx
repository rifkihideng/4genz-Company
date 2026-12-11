"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { Code2, Compass, Palette } from "lucide-react";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { Navbar } from "@/components/ui/navbar";
import { useI18n } from "@/lib/i18n";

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

const values = [
  {
    letter: "I",
    nameKey: "cp.value.inovasi",
    descKey: "cp.value.inovasi.desc",
    behaviors: [
      { titleKey: "cp.value.inovasi.1", descKey: "cp.value.inovasi.1.desc" },
      { titleKey: "cp.value.inovasi.2", descKey: "cp.value.inovasi.2.desc" },
      { titleKey: "cp.value.inovasi.3", descKey: "cp.value.inovasi.3.desc" },
    ],
  },
  {
    letter: "K",
    nameKey: "cp.value.kolaborasi",
    descKey: "cp.value.kolaborasi.desc",
    behaviors: [
      { titleKey: "cp.value.kolaborasi.1", descKey: "cp.value.kolaborasi.1.desc" },
      { titleKey: "cp.value.kolaborasi.2", descKey: "cp.value.kolaborasi.2.desc" },
      { titleKey: "cp.value.kolaborasi.3", descKey: "cp.value.kolaborasi.3.desc" },
    ],
  },
  {
    letter: "I",
    nameKey: "cp.value.integritas",
    descKey: "cp.value.integritas.desc",
    behaviors: [
      { titleKey: "cp.value.integritas.1", descKey: "cp.value.integritas.1.desc" },
      { titleKey: "cp.value.integritas.2", descKey: "cp.value.integritas.2.desc" },
      { titleKey: "cp.value.integritas.3", descKey: "cp.value.integritas.3.desc" },
    ],
  },
  {
    letter: "D",
    nameKey: "cp.value.dampak",
    descKey: "cp.value.dampak.desc",
    behaviors: [
      { titleKey: "cp.value.dampak.1", descKey: "cp.value.dampak.1.desc" },
      { titleKey: "cp.value.dampak.2", descKey: "cp.value.dampak.2.desc" },
      { titleKey: "cp.value.dampak.3", descKey: "cp.value.dampak.3.desc" },
    ],
  },
];

// TODO: Lengkapi dengan milestone berikutnya seiring perusahaan berkembang.
const history = [
  {
    year: "2026",
    titleKey: "cp.history.2026.title",
    descKey: "cp.history.2026.desc",
  },
];

const team = [
  {
    roleKey: "cp.team.teknik",
    descKey: "cp.team.teknik.desc",
    icon: Code2,
  },
  {
    roleKey: "cp.team.desain",
    descKey: "cp.team.desain.desc",
    icon: Palette,
  },
  {
    roleKey: "cp.team.strategi",
    descKey: "cp.team.strategi.desc",
    icon: Compass,
  },
];

export default function CompanyProfilePage() {
  const { t } = useI18n();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const forceLoop = () => {
      if (!video.loop) video.loop = true;
    };

    const handleEnded = () => {
      video.currentTime = 0;
      void video.play().catch(() => {});
    };

    const handlePause = () => {
      if (!video.ended) void video.play().catch(() => {});
    };

    video.loop = true;
    video.addEventListener("ended", handleEnded);
    video.addEventListener("pause", handlePause);
    video.addEventListener("timeupdate", forceLoop);

    const observer = new MutationObserver(() => {
      if (!video.loop) video.loop = true;
    });
    observer.observe(video, { attributes: true, attributeFilter: ["loop"] });

    return () => {
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("timeupdate", forceLoop);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      {/* NAVBAR */}
      <Navbar activeHref="/company-profile" />

      {/* PAGE HEADER */}
      <section className="bg-white px-5 py-16 dark:bg-[#14141A] sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <Reveal className="mx-auto max-w-[1280px]">
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">
            {t("cp.header")}
          </h1>
        </Reveal>
      </section>

      <SectionCurve from="card" to="main" />

      {/* COMPANY PROFILE CONTENT (TENTANG) */}
      <section className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        {/* Background video */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src="/about%20perusahaan.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F]/40 via-transparent to-[#0B0B0F]/60" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1280px]">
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
                className="mx-auto h-44 w-44 rounded-full object-cover mix-blend-multiply dark:mix-blend-normal sm:h-52 sm:w-52"
              />
              <p className="mt-6 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                {t("cp.role")}
              </p>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="text-base leading-8 text-neutral-200 sm:text-lg sm:leading-10">
                {t("cp.desc")}
              </p>

              <div className="mt-12 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/15 bg-black/30 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C]">
                    {t("cp.visi")}
                  </p>
                  <p className="mt-4 text-sm leading-8 text-neutral-200">
                    {t("cp.visi.desc")}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-black/30 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C]">
                    {t("cp.misi")}
                  </p>
                  <p className="mt-4 text-sm leading-8 text-neutral-200">
                    {t("cp.misi.desc")}
                  </p>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* NILAI-NILAI DASAR PERUSAHAAN */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            {t("cp.values.label")}
          </p>

          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-16">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              {t("cp.values.title")}
            </h2>
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              {t("cp.values.desc")}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.nameKey} delay={i * 0.06} className="h-full">
                <div className="h-full rounded-3xl border border-black/10 p-7 dark:border-white/10 sm:p-8">
                  <div className="flex items-start gap-5">
                    <span className="text-5xl font-black leading-none text-[#C9A87C] sm:text-6xl">
                      {value.letter}
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold sm:text-2xl">
                        {t(value.nameKey)}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                        {t(value.descKey)}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-7 space-y-5 border-t border-black/10 pt-7 dark:border-white/10">
                    {value.behaviors.map((behavior) => (
                      <li key={behavior.titleKey}>
                        <p className="text-sm font-semibold">
                          {t(behavior.titleKey)}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                          {t(behavior.descKey)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* SEJARAH & LATAR BELAKANG */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            {t("cp.history.label")}
          </p>

          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-16">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              {t("cp.history.title")}
            </h2>
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              {t("cp.history.desc")}
            </p>
          </div>

          <ol className="mt-12 space-y-8 border-l border-black/15 pl-6 dark:border-white/15 sm:mt-16 sm:pl-8">
            {history.map((item) => (
              <li key={item.year} className="relative">
                <span className="absolute -left-5 top-1.5 h-2 w-2 rounded-full bg-[#C9A87C] sm:-left-7" />
                <p className="text-sm font-semibold text-[#C9A87C]">
                  {item.year}
                </p>
                <h3 className="mt-1 text-xl font-semibold sm:text-2xl">
                  {t(item.titleKey)}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                  {t(item.descKey)}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <SectionCurve from="main" to="card" />

      {/* TEAM */}
      <section className="bg-white px-5 py-20 dark:bg-[#14141A] sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            {t("cp.team.label")}
          </p>

          <div className="grid gap-8 md:grid-cols-[1fr_1.3fr] md:items-end md:gap-16">
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              {t("cp.team.title")}
            </h2>
            <p className="text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
              {t("cp.team.desc")}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-3">
            {team.map((member, i) => {
              const Icon = member.icon;

              return (
                <Reveal key={member.roleKey} delay={i * 0.08} className="h-full">
                  <div className="h-full rounded-3xl border border-black/10 p-7 dark:border-white/10 sm:p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C9A87C]/10">
                      <Icon className="text-[#C9A87C]" size={22} />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold sm:text-2xl">
                      {t(member.roleKey)}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
                      {t(member.descKey)}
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
