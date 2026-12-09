"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

export function Navbar({ activeHref }: { activeHref?: string }) {
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#F8F8F6]/95 backdrop-blur dark:border-white/10 dark:bg-[#0B0B0F]/95">
      <nav className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-10">
        <Link href="/" className="text-2xl font-black tracking-[-0.08em]">
          4GENZ<span className="text-[#C9A87C]">.</span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-9 text-sm text-neutral-600 dark:text-neutral-300 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition hover:text-[#C9A87C] ${
                item.href === activeHref ? "text-[#C9A87C]" : ""
              }`}
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageToggle />
          <Link
            href="/#contact"
            className="hidden rounded-full bg-[#171717] px-4 py-3 text-xs text-white transition hover:bg-[#C9A87C] dark:bg-[#C9A87C] dark:hover:bg-[#B08D57] sm:inline-flex sm:px-5 sm:text-sm"
          >
            {t("nav.hubungiKami")}
            <ArrowUpRight className="ml-2 inline" size={15} />
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
