"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { YOUTUBE_URL } from "./links";

const pages = [
  { href: "/games/loaded", key: "loaded" },
  { href: "/devlog", key: "devlog" },
  { href: "/about", key: "team" },
  { href: "/programs", key: "tools" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const otherLocale = locale === "ko" ? "en" : "ko";
  const close = () => setOpen(false);

  /** Keeps the ?project= filter, which the plain link would drop. */
  const switchLanguage = (event: React.MouseEvent) => {
    close();
    if (!window.location.search || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    router.push(pathname + window.location.search, { locale: otherLocale });
  };

  return (
    <header className="site-header">
      <Link href="/main" className="site-logo" aria-label={t("home")} onClick={close}>
        <Image src="/images/chicken-wind-mark.png" alt="" width={506} height={489} priority />
        <span>CHICKEN WIND</span>
      </Link>
      <button className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
        {t("menu")}
      </button>
      <nav id="main-navigation" className={open ? "site-nav is-open" : "site-nav"}>
        {pages.map(({ href, key }) => (
          <Link key={href} href={href} onClick={close} aria-current={pathname.startsWith(href) ? "page" : undefined}>
            {t(key)}
          </Link>
        ))}
        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">{t("youtube")}</a>
        <Link href={pathname} locale={otherLocale} onClick={switchLanguage} className="language">
          {t("language")}
        </Link>
      </nav>
    </header>
  );
}
