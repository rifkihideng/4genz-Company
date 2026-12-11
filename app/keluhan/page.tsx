"use client";

import { useId } from "react";
import Footer from "@/app/components/Footer";
import Reveal from "@/app/components/Reveal";
import { Navbar } from "@/components/ui/navbar";
import KeluhanForm from "@/components/keluhan-form";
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

export default function KeluhanPage() {
  const { t } = useI18n();

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F8F8F6] text-[#171717] dark:bg-[#0B0B0F] dark:text-[#F5F5F5]">
      {/* NAVBAR */}
      <Navbar activeHref="/keluhan" />

      {/* PAGE HEADER */}
      <section className="bg-white px-5 pb-16 pt-24 dark:bg-[#14141A] sm:px-8 sm:pb-20 sm:pt-28 lg:px-10 lg:pb-24 lg:pt-32">
        <Reveal className="mx-auto max-w-[1280px]">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A87C] sm:text-xs">
            {t("keluhan.label")}
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl">
            {t("keluhan.title")}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-500 dark:text-neutral-400 sm:text-lg sm:leading-10">
            {t("keluhan.desc")}
          </p>
        </Reveal>
      </section>

      <SectionCurve from="card" to="main" />

      {/* FORM */}
      <Reveal>
        <KeluhanForm />
      </Reveal>

      <Footer />
    </main>
  );
}
