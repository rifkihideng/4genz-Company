"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

/* ------------------------------------------------------------------ */
/* CurvedDivider                                                       */
/* ------------------------------------------------------------------ */

type DividerVariant = "wave" | "arc" | "slope";

const dividerPaths: Record<DividerVariant, string> = {
  wave: "M0,0 C240,80 480,0 720,40 C960,80 1200,20 1440,0 L1440,160 L0,160 Z",
  arc: "M0,0 C360,100 1080,100 1440,0 L1440,160 L0,160 Z",
  slope: "M0,0 L1440,160 L0,160 Z",
};

const dividerEdgePaths: Record<DividerVariant, string> = {
  wave: "M0,0 C240,80 480,0 720,40 C960,80 1200,20 1440,0",
  arc: "M0,0 C360,100 1080,100 1440,0",
  slope: "M0,0 L1440,160",
};

export function CurvedDivider({
  variant = "wave",
  flip = false,
  gradient = false,
  accent = false,
  className,
}: {
  variant?: DividerVariant;
  flip?: boolean;
  gradient?: boolean;
  accent?: boolean;
  className?: string;
}) {
  const gradientId = useId();
  const fill = gradient ? `url(#${gradientId})` : "currentColor";

  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-12 w-full sm:h-20 ${
        flip ? "-scale-y-100" : ""
      } ${className ?? ""}`}
    >
      {gradient && (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
          </linearGradient>
        </defs>
      )}
      <path d={dividerPaths[variant]} fill={fill} />
      {accent && (
        <path
          d={dividerEdgePaths[variant]}
          fill="none"
          stroke="#C9A87C"
          strokeOpacity="0.4"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* AnimatedCurve                                                       */
/* ------------------------------------------------------------------ */

type Point = [number, number];

// Catmull-Rom → cubic Bezier conversion, so any point list becomes a
// single smooth path.
function buildSmoothPath(points: Point[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0][0]} ${points[0][1]}`;

  const segments: string[] = [`M ${points[0][0]} ${points[0][1]}`];

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    segments.push(`C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2[0]} ${p2[1]}`);
  }

  return segments.join(" ");
}

const defaultPoints: Point[] = [
  [0, 120],
  [80, 20],
  [160, 140],
  [240, 40],
  [320, 100],
];

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function AnimatedCurve({
  points = defaultPoints,
  width = 320,
  height = 160,
  strokeWidth = 2,
  duration = 1600,
  animate = true,
  className,
}: {
  points?: Point[];
  width?: number;
  height?: number;
  strokeWidth?: number;
  duration?: number;
  animate?: boolean;
  className?: string;
}) {
  const pathRef = useRef<SVGPathElement>(null);
  const [inView, setInView] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const shouldAnimate = animate && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAnimate) return;

    const el = pathRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldAnimate]);

  const drawn = !shouldAnimate || inView;
  const d = buildSmoothPath(points);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
      className={className}
    >
      <path
        ref={pathRef}
        d={d}
        suppressHydrationWarning
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={drawn ? 0 : 1}
        style={{ transition: `stroke-dashoffset ${duration}ms ease-out` }}
      />
    </svg>
  );
}
