"use client";

import { useEffect, useRef } from "react";
import { posterOf } from "@/lib/devlogText";

/**
 * A short silent loop that stands in for a GIF. It downloads and plays only while on screen.
 * Its poster is the .jpg with the same name. Without an alt text it is treated as decoration.
 */
export function Clip({ src, alt }: { src: string; alt?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = !!alt;
      return;
    }
    let stopped = false;
    video.muted = true;
    const toggle = () => {
      if (video.controls) return;
      stopped = !video.paused;
      if (stopped) video.pause();
      else video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      // Phones in low-power mode refuse to autoplay, so offer a play button there.
      else if (!stopped) video.play().catch((error) => { if (error.name === "NotAllowedError") video.controls = !!alt; });
    }, { threshold: 0.2 });
    observer.observe(video);
    video.addEventListener("click", toggle);
    return () => {
      observer.disconnect();
      video.removeEventListener("click", toggle);
    };
  }, [src, alt]);

  return <video ref={ref} src={src} poster={posterOf(src)} preload="none" muted loop playsInline aria-label={alt || undefined} aria-hidden={alt ? undefined : true} />;
}
