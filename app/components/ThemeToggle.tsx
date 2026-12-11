"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

function getSnapshot() {
  try {
    return document.documentElement.classList.contains("dark");
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

export default function ThemeToggle({ light = false }: { light?: boolean }) {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <button
      type="button"
      onClick={() => {
        const next = !dark;
        const root = document.documentElement;
        root.classList.toggle("dark", next);
        try {
          localStorage.setItem("theme", next ? "dark" : "light");
        } catch {
          // abaikan
        }
      }}
      aria-label={dark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      title={dark ? "Mode terang" : "Mode gelap"}
      className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${
        light
          ? "border-white/20 text-white hover:bg-white/10"
          : "border-black/10 text-neutral-600 hover:bg-black/5 dark:border-white/10 dark:text-neutral-300 dark:hover:bg-white/10"
      }`}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
