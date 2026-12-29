"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageMenu } from "./LanguageMenu";
import { ThemeToggle } from "./ThemeToggle";
import { YOUTUBE_URL } from "./links";

const pages = [
  { href: "/games", key: "projects" },
  { href: "/devlog", key: "devlog" },
  { href: "/about", key: "team" },
  { href: "/programs", key: "tools" },
  { href: "/events", key: "events" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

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
        <LanguageMenu onPick={close} />
      </nav>
      <ThemeToggle />
    </header>
  );
}
