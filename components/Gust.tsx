"use client";

import { useEffect, useRef } from "react";

type Leaf = { el: HTMLElement; x: number; v: number; cx: number; cy: number };

const REACH = 320;

/**
 * Blows everything marked [data-gust] inside it: once when the page opens,
 * then whenever the pointer sweeps past. Each piece springs back on its own.
 */
export function Gust({ className, children }: { className?: string; children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let leaves: Leaf[] = [];
    let frame = 0;
    let last: { x: number; time: number } | null = null;

    const measure = () => {
      const box = host.getBoundingClientRect();
      leaves = [...host.querySelectorAll<HTMLElement>("[data-gust]")].map((el) => {
        el.style.transform = "";
        const r = el.getBoundingClientRect();
        return { el, x: 0, v: 0, cx: r.left - box.left + r.width / 2, cy: r.top - box.top + r.height / 2 };
      });
    };

    const tick = () => {
      let moving = false;
      for (const leaf of leaves) {
        leaf.v = (leaf.v - leaf.x * 0.07) * 0.88;
        leaf.x += leaf.v;
        if (Math.abs(leaf.x) + Math.abs(leaf.v) < 0.05) {
          leaf.x = leaf.v = 0;
          leaf.el.style.transform = "";
        } else {
          moving = true;
          leaf.el.style.transform = `translateX(${leaf.x * 0.5}px) skewX(${-leaf.x * 0.55}deg)`;
        }
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const push = (leaf: Leaf, force: number) => {
      leaf.v = Math.max(-9, Math.min(9, leaf.v + force));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const now = performance.now();
      if (last && now - last.time < 100) {
        const speed = event.clientX - last.x;
        const box = host.getBoundingClientRect();
        for (const leaf of leaves) {
          const distance = Math.hypot(leaf.cx - (event.clientX - box.left), leaf.cy - (event.clientY - box.top));
          if (distance < REACH) push(leaf, speed * 0.07 * (1 - distance / REACH));
        }
      }
      last = { x: event.clientX, time: now };
    };

    const timers: number[] = [];
    let stopped = false;
    document.fonts.ready.then(() => {
      if (stopped) return;
      measure();
      for (const leaf of leaves) timers.push(window.setTimeout(() => push(leaf, 8), 250 + leaf.cx * 0.5));
    });
    host.addEventListener("pointermove", onMove);
    window.addEventListener("resize", measure);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      host.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return <section ref={root} className={className}>{children}</section>;
}

/**
 * Splits a line into letters the gust can move, without changing what screen readers hear.
 * Lines break at spaces, or in Japanese at the \u200b marks in the text.
 */
export function GustLine({ text }: { text: string }) {
  return (
    <span className="gust-line">
      <span className="sr-only">{text} </span>
      <span aria-hidden="true">
        {text.split(/[ \u200b]/).map((word, w) => (
          <span key={w} className="gust-word">
            {[...word].map((letter, i) => <span key={i} data-gust>{letter}</span>)}
          </span>
        ))}
      </span>
    </span>
  );
}
