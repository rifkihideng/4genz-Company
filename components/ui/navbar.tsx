"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import ThemeToggle from "@/app/components/ThemeToggle";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { useI18n } from "@/lib/i18n";

const navigation = [
  { labelKey: "nav.tentang", href: "/company-profile" },
  { labelKey: "nav.layanan", href: "/#services" },
  { labelKey: "nav.portofolio", href: "/#portfolio" },
  { labelKey: "nav.galeri", href: "/galeri" },
  { labelKey: "nav.keluhan", href: "/keluhan" },
];

export function Navbar({
  activeHref,
  transparent = false,
}: {
  activeHref?: string;
  transparent?: boolean;
}) {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = transparent && !scrolled;

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-black/10 bg-[#F8F8F6]/80 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-[#0B0B0F]/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
        <Link
          href="/"
          className={`font-display text-2xl font-black tracking-[-0.08em] ${overHero ? "text-white" : ""}`}
        >
          4GENZ<span className="text-[#C9A87C]">.</span>
        </Link>

        {/* DESKTOP MENU */}
        <div
          className={`hidden items-center gap-9 text-sm md:flex ${
            overHero ? "text-white" : "text-neutral-600 dark:text-neutral-300"
          }`}
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative py-2 transition hover:text-[#C9A87C] ${
                item.href === activeHref ? "text-[#C9A87C]" : ""
              }`}
            >
              {t(item.labelKey)}
              <span
                className={`absolute bottom-0 left-0 h-px bg-[#C9A87C] transition-all duration-300 ${
                  item.href === activeHref ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle light={overHero} />
          <LanguageToggle light={overHero} />
          <Link
            href="/#contact"
            className="hidden rounded-full bg-[#171717] px-4 py-3 text-xs text-white transition hover:bg-[#C9A87C] dark:bg-[#C9A87C] dark:hover:bg-[#B08D57] sm:inline-flex sm:px-5 sm:text-sm"
          >
            {t("nav.hubungiKami")}
            <ArrowUpRight className="ml-2 inline" size={15} />
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}

export default Navbar;
