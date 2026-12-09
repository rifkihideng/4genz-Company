"use client";

import { motion } from "framer-motion";

export default function AnimatedHeroBackground() {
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
    </div>
  );
}
