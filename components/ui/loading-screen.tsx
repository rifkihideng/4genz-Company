"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { RocketLoader } from "@/components/ui/rocket-loader";

type LoadingScreenProps = {
  isLoading: boolean;
  /** Minimum time (ms) the screen stays visible so it never flashes. */
  minDuration?: number;
  /** Duration (ms) of the fade-out transition. */
  fadeDuration?: number;
  /** Accessible (sr-only) label text. */
  label?: string;
  /** Brand/title text shown under the rocket. */
  title?: string;
  /** Short tagline shown under the title. */
  description?: string;
  className?: string;
};

export function LoadingScreen({
  isLoading,
  minDuration = 1500,
  fadeDuration = 500,
  label = "Loading...",
  title = "4GENZ",
  description = "Membangun solusi digital untuk generasi berikutnya.",
  className,
}: LoadingScreenProps) {
  // "visible" -> shown at full opacity; "fading" -> fading out; "hidden" -> unmounted.
  const [phase, setPhase] = useState<"visible" | "fading" | "hidden">(
    isLoading ? "visible" : "hidden",
  );
  const [wasLoading, setWasLoading] = useState(isLoading);
  const wasShowingRef = useRef(isLoading);

  // Re-show immediately when `isLoading` flips back to true (derived state).
  if (wasLoading !== isLoading) {
    setWasLoading(isLoading);
    if (isLoading) {
      setPhase("visible");
    }
  }

  // Schedule the fade-out + unmount once loading finishes.
  useEffect(() => {
    if (isLoading) {
      wasShowingRef.current = true;
      return;
    }
    if (!wasShowingRef.current) return; // never shown — nothing to fade out
    wasShowingRef.current = false;

    const fadeTimer = setTimeout(() => setPhase("fading"), minDuration);
    const hideTimer = setTimeout(
      () => setPhase("hidden"),
      minDuration + fadeDuration,
    );

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [isLoading, minDuration, fadeDuration]);

  const mounted = phase !== "hidden";

  // Lock body scroll while the overlay is mounted; restore it on unmount.
  useEffect(() => {
    if (!mounted) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy={isLoading}
      className={cn(
        "fixed inset-x-0 top-0 z-[9999] h-screen transition-opacity ease-out supports-[height:100dvh]:h-dvh",
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100",
        className,
      )}
      style={{ transitionDuration: `${fadeDuration}ms` }}
    >
      <span className="sr-only">{label}</span>

      <div className="absolute inset-0">
        <RocketLoader />
      </div>

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[calc(50%+64px)] w-full max-w-xs -translate-x-1/2 px-6 text-center"
      >
        <p className="text-2xl font-black tracking-[-0.06em] text-slate-800">
          {title}
          <span className="text-[#C9A87C]">.</span>
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-600">
          {description}
        </p>
      </div>
    </div>
  );
}

export default LoadingScreen;
