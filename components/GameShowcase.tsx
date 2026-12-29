import Image from "next/image";
import { useTranslations } from "next-intl";
import { games } from "@/app/[locale]/games/_data/gameData";
import { Link } from "@/i18n/navigation";

/** A game's key art with its one-line description, with anything passed in shown below it. */
export function GameShowcase({ slug, linkLabel, children }: { slug: string; linkLabel: string; children?: React.ReactNode }) {
  const t = useTranslations("games");
  return (
    <article className="showcase ink">
      <Link href={`/games/${slug}`} className="showcase-art" tabIndex={-1} aria-hidden="true">
        <Image src={games[slug].image} alt="" width={1920} height={960} sizes="100vw" />
      </Link>
      <div className="showcase-text">
        <h2><span className="sr-only">{games[slug].title}, </span>{t(`items.${slug}.headline`)}</h2>
        <Link href={`/games/${slug}`} className="button">{linkLabel}</Link>
      </div>
      {children}
    </article>
  );
}
