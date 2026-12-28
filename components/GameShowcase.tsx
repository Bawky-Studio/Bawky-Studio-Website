import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** LOADED key art with its one-line description, shared by the homepage and the games page. */
export function GameShowcase({ linkLabel, priority = false }: { linkLabel: string; priority?: boolean }) {
  const t = useTranslations("games");
  return (
    <article className="showcase">
      <Link href="/games/loaded" className="showcase-art" tabIndex={-1} aria-hidden="true">
        <Image src="/images/loaded-key-art.jpg" alt="" width={1920} height={960} sizes="100vw" priority={priority} />
      </Link>
      <div className="showcase-text">
        <h2><span className="sr-only">LOADED, </span>{t("items.loaded.headline")}</h2>
        <Link href="/games/loaded" className="button">{linkLabel}</Link>
      </div>
    </article>
  );
}
