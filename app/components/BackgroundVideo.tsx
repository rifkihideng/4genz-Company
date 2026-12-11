"use client";

import { useEffect, useRef } from "react";

export default function BackgroundVideo({
  src,
  className,
}: {
  src: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const forceLoop = () => {
      if (!video.loop) video.loop = true;
    };

    const handleEnded = () => {
      video.currentTime = 0;
      void video.play().catch(() => {});
    };

    const handlePause = () => {
      if (!video.ended) void video.play().catch(() => {});
    };

    video.loop = true;
    video.addEventListener("ended", handleEnded);
    video.addEventListener("pause", handlePause);
    video.addEventListener("timeupdate", forceLoop);

    const observer = new MutationObserver(() => {
      if (!video.loop) video.loop = true;
    });
    observer.observe(video, { attributes: true, attributeFilter: ["loop"] });

    return () => {
      video.removeEventListener("ended", handleEnded);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("timeupdate", forceLoop);
      observer.disconnect();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
    />
  );
}
