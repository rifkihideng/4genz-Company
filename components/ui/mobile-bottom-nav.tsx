"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ClipboardList, Home, Images, Mail } from "lucide-react";

const items = [
  { label: "Beranda", href: "/", icon: Home },
  { label: "Tentang", href: "/company-profile", icon: Building2 },
  { label: "Galeri", href: "/galeri", icon: Images },
  { label: "Keluhan", href: "/keluhan", icon: ClipboardList },
  { label: "Kontak", href: "/#contact", icon: Mail },
];

function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname.startsWith(href);
}

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around gap-1
        border-t border-black/10 bg-[#F8F8F6]/95 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur
        dark:border-white/10 dark:bg-[#0B0B0F]/95
        sm:hidden"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href, pathname);

        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg text-[10px] leading-none transition-colors ${
              active
                ? "font-semibold text-[#C9A87C]"
                : "text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            <Icon size={22} aria-hidden="true" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default MobileBottomNav;
