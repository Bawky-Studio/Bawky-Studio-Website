import { useTranslations } from "next-intl";

type Item = { title: string; text: string };

/** What the game is at a glance: a short fact list beside what makes it fun. */
export function GameInfo({ slug }: { slug: string }) {
  const t = useTranslations("games");
  const facts = t.raw(`items.${slug}.facts`) as Item[];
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
        <p>{t(`items.${slug}.fun.text`)}</p>
      </section>
    </div>
  );
}
