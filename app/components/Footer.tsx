"use client";

import { Clock, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

const quickLinks = [
  { labelKey: "nav.tentang", href: "/company-profile" },
  { labelKey: "nav.layanan", href: "/#services" },
  { labelKey: "nav.portofolio", href: "/#portfolio" },
  { labelKey: "nav.galeri", href: "/galeri" },
  { labelKey: "nav.keluhan", href: "/keluhan" },
  { labelKey: "nav.faq", href: "/#faq" },
  { labelKey: "nav.kontak", href: "/#contact" },
];

const socials = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4V8h4v2.5" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@4genz.tech?is_from_webapp=1&sender_device=pc",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-black/10 bg-[#F8F8F6] px-5 py-12 dark:border-white/10 dark:bg-[#0B0B0F] sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto grid max-w-[1280px] gap-12 md:grid-cols-12 md:gap-8">
        {/* Brand */}
        <div className="md:col-span-5">
          <Link href="/" className="text-2xl font-black tracking-[-0.08em]">
            4GENZ<span className="text-[#C9A87C]">.</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-500 dark:text-neutral-400">
            {t("footer.desc")}
          </p>

          <div className="mt-6 flex gap-3">
            {socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-neutral-600 transition hover:border-[#C9A87C] hover:text-[#C9A87C] dark:border-white/10 dark:text-neutral-300"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <nav className="md:col-span-3" aria-label={t("footer.menu")}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
            {t("footer.menu")}
          </p>
          <ul className="mt-5 flex flex-col gap-3 text-sm text-neutral-600 dark:text-neutral-300">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition hover:text-[#C9A87C]"
                >
                  {t(link.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact info */}
        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400">
            {t("footer.kontak")}
          </p>
          <ul className="mt-5 flex flex-col gap-4 text-sm text-neutral-600 dark:text-neutral-300">
            <li className="flex items-start gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-[#C9A87C]" />
              <a
                href="mailto:4genz.technology@gmail.com"
                className="break-all transition hover:text-[#C9A87C]"
              >
                4genz.technology@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#C9A87C]" />
              <span>{t("footer.alamat")}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-[#C9A87C]" />
              <span>{t("footer.jam")}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-[1280px] flex-col justify-between gap-4 border-t border-black/10 pt-6 text-xs text-neutral-500 dark:border-white/10 dark:text-neutral-400 sm:flex-row sm:items-center">
        <p>{t("footer.copyright")}</p>
        <p>{t("footer.tagline")}</p>
      </div>
    </footer>
  );
}
