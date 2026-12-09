"use client";

import { AnimatedCurve, CurvedDivider } from "@/components/ui/curved-line";

export default function CurvedLineDemo() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      {/* Section 1: gradient hero + divider at the bottom */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
        <div className="mx-auto flex min-h-[320px] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">Curved Dividers</h1>
          <p className="mt-4 max-w-md text-white/80">
            Pembatas lengkung responsif yang menyatu dengan warna section
            berikutnya.
          </p>
        </div>

        {/* Wave divider blends into the next section's background */}
        <CurvedDivider
          variant="wave"
          className="absolute inset-x-0 bottom-0 text-white dark:text-zinc-950"
        />
      </section>

      {/* Section 2: animated decorative curve */}
      <section className="bg-white px-6 py-24 text-center dark:bg-zinc-950">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">
            Animated curve
          </h2>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            Garis melengkung yang menggambar dirinya sendiri saat terlihat di
            layar.
          </p>

          <div className="mt-10 flex justify-center text-indigo-500 dark:text-indigo-400">
            <AnimatedCurve className="w-full max-w-md" />
          </div>

          {/* Variasi: arc + slope */}
          <div className="mt-16 grid gap-10 sm:grid-cols-2">
            <div className="flex flex-col items-center gap-2 text-emerald-500 dark:text-emerald-400">
              <AnimatedCurve
                points={[
                  [0, 80],
                  [80, 20],
                  [160, 140],
                  [240, 40],
                  [320, 80],
                ]}
                duration={2000}
                className="w-full max-w-xs"
              />
              <p className="text-xs text-zinc-400">Arc — custom points</p>
            </div>
            <div className="flex flex-col items-center gap-2 text-amber-500 dark:text-amber-400">
              <AnimatedCurve
                strokeWidth={3}
                duration={1200}
                className="w-full max-w-xs"
              />
              <p className="text-xs text-zinc-400">S-curve — tebal 3px</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
