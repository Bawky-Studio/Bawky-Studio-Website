"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { languageNames, routing, type Locale } from "@/i18n/routing";

/** Dropdown that opens the current page in another language. */
export function LanguageMenu({ onPick }: { onPick: () => void }) {
  const t = useTranslations("nav");
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /** Keeps the ?project= filter, which the plain link would drop. */
  const pick = (event: React.MouseEvent, locale: Locale) => {
    setOpen(false);
    onPick();
    if (!window.location.search || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    router.push(pathname + window.location.search, { locale });
  };

  return (
    <div ref={root} className="language" onBlur={(event) => { if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) setOpen(false); }}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="language-list" onClick={() => setOpen(!open)}>
        <span className="sr-only">{t("language")}: </span>{languageNames[current]}
        <svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5" /></svg>
      </button>
      <ul id="language-list" hidden={!open}>
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link href={pathname} locale={locale} hrefLang={locale} aria-current={locale === current ? "true" : undefined} onClick={(event) => pick(event, locale)}>
              {languageNames[locale]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
