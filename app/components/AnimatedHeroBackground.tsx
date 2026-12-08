"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CrowdCanvas } from "@/components/ui/skiper39";

export default function AnimatedHeroBackground() {
  const [showCrowd, setShowCrowd] = useState(false);

  // Defer the canvas animation until after the first paint so it never
  // competes with the hero text for the critical rendering path.
  useEffect(() => {
    const idle = window.requestIdleCallback?.(() => setShowCrowd(true));
    if (idle === undefined) {
      const timer = setTimeout(() => setShowCrowd(true), 300);
      return () => clearTimeout(timer);
    }
    return () => cancelIdleCallback(idle);
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Curved lines */}
      <svg
        className="absolute inset-0 h-full w-full text-[#C9A87C]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M-40 720 C 260 650, 520 800, 840 710 S 1240 660, 1320 690"
          stroke="currentColor"
          strokeOpacity="0.14"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.4, ease: "easeInOut" }}
        />
        <motion.path
          d="M-40 748 C 300 700, 560 812, 900 738 S 1240 700, 1340 720"
          stroke="currentColor"
          strokeOpacity="0.10"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.8, delay: 0.3, ease: "easeInOut" }}
        />
      </svg>

      {/* Walking crowd (GSAP canvas) */}
      {showCrowd && (
        <CrowdCanvas
          src="https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png"
          rows={15}
          cols={7}
          className="absolute bottom-0 left-0 h-full w-full"
        />
      )}
    </div>
  );
}
