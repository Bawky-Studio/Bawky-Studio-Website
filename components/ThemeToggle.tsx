"use client";

import { useLayoutEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { themes, type Theme } from "@/lib/theme";

const icons: Record<Theme, React.ReactNode> = {
  light: <><circle cx="12" cy="12" r="4.5" fill="currentColor" /><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" /></>,
  system: <><path d="M2.5 4h19v12.5h-19z" /><path d="M7.5 21h9M12 16.5V21" /></>,
  dark: <path d="M20.5 14.2A9 9 0 0 1 9.8 3.5a9 9 0 1 0 10.7 10.7z" fill="currentColor" />,
};

/** Light, system or dark. The new mode sweeps across the page from the left, like a gust. */
export function ThemeToggle() {
  const t = useTranslations("theme");
  const [choice, setChoice] = useState<Theme>("system");

  useLayoutEffect(() => {
    // Also covers a language switch, which replaces <html> and what the script wrote on it.
    const sync = () => setChoice(window.applyTheme?.() ?? "system");
    sync();
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => {
      system.removeEventListener("change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const pick = (theme: Theme) => {
    setChoice(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Storage is blocked. The choice can't be kept, so stay on the system setting.
    }
    const apply = () => setChoice(window.applyTheme?.() ?? "system");
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(apply);
    else apply();
  };

  return (
    <fieldset className="theme-toggle">
      <legend className="sr-only">{t("label")}</legend>
      {themes.map((theme) => (
        <label key={theme} title={t(theme)}>
          <input type="radio" name="theme" className="sr-only" checked={choice === theme} onChange={() => pick(theme)} aria-label={t(theme)} />
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">{icons[theme]}</svg>
        </label>
      ))}
    </fieldset>
  );
}
