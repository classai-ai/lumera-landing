"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type BackgroundVideoProps = {
  src: string;
  fallbackImage: string;
  fallbackAlt: string;
  overlayClassName?: string;
  className?: string;
};

export default function BackgroundVideo({
  src,
  fallbackImage,
  fallbackAlt,
  overlayClassName = "bg-black/30",
  className = "",
}: BackgroundVideoProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {reducedMotion ? (
        <Image
          src={fallbackImage}
          alt={fallbackAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      ) : (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
          aria-hidden="true"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
      <div className={`absolute inset-0 ${overlayClassName}`} aria-hidden="true" />
    </div>
  );
}
