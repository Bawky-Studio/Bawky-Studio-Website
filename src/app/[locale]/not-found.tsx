import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <div className="not-found">
      <div className="wind-mark" aria-hidden="true" />
      <p className="giant-number">404</p>
      <h1>{t("title")}</h1>
      <p>{t("text")}</p>
      <Link href="/main" className="button">{t("home")}</Link>
    </div>
  );
}
