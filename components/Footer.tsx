import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { YOUTUBE_URL } from "./links";

export const Footer = () => {
  const t = useTranslations("nav");
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} CHICKEN WIND</span>
      <Link href="/events">{t("events")}</Link>
      <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">{t("youtube")}</a>
      <a href="https://github.com/DevBawky" target="_blank" rel="noopener noreferrer">GitHub</a>
    </footer>
  );
};
