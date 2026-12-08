"use client";

import { useEffect, useState } from "react";

export default function Typewriter({
  text,
  speed = 70,
  delay = 300,
  pause = 1600,
  className,
}: {
  text: string;
  speed?: number;
  delay?: number;
  pause?: number;
  className?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = (phase: "typing" | "erasing", i: number) => {
      if (cancelled) return;

      if (phase === "typing") {
        if (i <= text.length) {
          setCount(i);
          timer = setTimeout(() => tick("typing", i + 1), speed);
        } else {
          timer = setTimeout(() => tick("erasing", i - 1), pause);
        }
      } else {
        if (i >= 0) {
          setCount(i);
          timer = setTimeout(() => tick("erasing", i - 1), speed / 1.5);
        } else {
          timer = setTimeout(() => tick("typing", 0), 400);
        }
      }
    };

    timer = setTimeout(() => tick("typing", 0), delay);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [text, speed, delay, pause]);

  return (
    <span className={className}>
      {text.slice(0, count)}
      <span className="ml-0.5 inline-block animate-pulse" aria-hidden="true">
        |
      </span>
    </span>
  );
}

