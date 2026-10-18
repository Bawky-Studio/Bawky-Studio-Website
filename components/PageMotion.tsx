"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

/** Progressive enhancement: content stays visible without JS or observers. */
export function PageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const animations: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        const delay = Number((target as HTMLElement).dataset.motionDelay || 0);
        animations.push(target.animate(
          [{ opacity: 0, transform: "translateY(20px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 700, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" },
        ));
        observer.unobserve(target);
      });
    }, { threshold: 0.08 });

    document.querySelectorAll("[data-cw-reveal], .cw-home .cw-section-top, .cw-home .cw-person, .cw-about-intro, .cw-home .cw-loaded").forEach((element) => observer.observe(element));
    const stop = () => {
      if (preference.matches) {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
      }
    };
    preference.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", stop);
    };
  }, [pathname]);

  return null;
}
