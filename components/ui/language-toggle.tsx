"use client";

import { useI18n } from "@/lib/i18n";

export function LanguageToggle({ light = false }: { light?: boolean }) {
  const { lang, setLang } = useI18n();
  const next = lang === "id" ? "en" : "id";

  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={lang === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
      title={lang === "id" ? "English" : "Indonesia"}
      className={`rounded-full border px-3 py-2 text-xs font-semibold tracking-wide transition hover:border-[#C9A87C] hover:text-[#C9A87C] ${
        light
          ? "border-white/20 text-white"
          : "border-black/10 text-neutral-600 dark:border-white/10 dark:text-neutral-300"
      }`}
    >
      {lang === "id" ? "ID" : "EN"}
    </button>
  );
}

export default LanguageToggle;
