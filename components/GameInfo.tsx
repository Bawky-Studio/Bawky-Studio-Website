import { Fragment } from "react";
import { useTranslations } from "next-intl";

type Item = { title: string; text: string };

/** What the game is at a glance: a short fact list beside what makes it fun. */
export function GameInfo({ slug }: { slug: string }) {
  const t = useTranslations("games");
  const facts = t.raw(`items.${slug}.facts`) as Item[];
  // As in devlog posts, a Korean sentence that ends in "다." is followed by a new line.
  const fun = t(`items.${slug}.fun.text`).split(/(?<=다\.)\s+/);
  return (
    <div className="game-info">
      <dl>
        {facts.map(({ title, text }) => (
          <div key={title}>
            <dt>{title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <section>
        <h3>{t("fun")}</h3>
        <p className="game-fun">{t(`items.${slug}.fun.title`)}</p>
        <p>{fun.map((line, n) => <Fragment key={n}>{n > 0 && <br />}{line}</Fragment>)}</p>
      </section>
    </div>
  );
}
