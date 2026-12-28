import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { crew } from "../../../../components/Crew";
import { GameShowcase } from "../../../../components/GameShowcase";
import { Gust, GustLine } from "../../../../components/Gust";
import { YOUTUBE_URL } from "../../../../components/links";
import { averageEvent } from "../events/averageEvent";

export default function Home() {
  const t = useTranslations("home");
  return (
    <div className="on-yellow">
      <Gust className="hero">
        <div className="hero-mark" aria-hidden="true" />
        <h1>{(t.raw("title") as string[]).map((line) => <GustLine key={line} text={line} />)}</h1>
        <div className="hero-intro">
          <p>{t("intro")}</p>
          <Link href="/about">{t("teamLink")}</Link>
        </div>
        <div className="hero-chickens" aria-hidden="true">
          {crew.map(({ key, image, size }) => (
            <Image key={key} className={`hero-${key}`} data-gust src={image} alt="" width={size[0]} height={size[1]} sizes="50vw" priority />
          ))}
        </div>
      </Gust>

      <GameShowcase linkLabel={t("loadedLink")} />

      <section className="home-tool">
        <div>
          <h2>{t("toolTitle")}</h2>
          <p>{t("toolText")}</p>
          <Link href="/programs" className="button">{t("toolLink")}</Link>
        </div>
        <Image src="/images/programs/kalivra-graph.png" alt="" width={1151} height={632} sizes="(max-width: 860px) 100vw, 64vw" />
      </section>

      <section className="home-event">
        <h2>{t("eventTitle")}</h2>
        <p className="giant-number"><span className="sr-only">{t("eventAverage")} </span>{averageEvent.average}</p>
        <div>
          <p>{t("eventText")} {t("eventAverageNote")}</p>
          <Link href="/events/avg-number" className="button">{t("eventLink")}</Link>
        </div>
      </section>

      <p className="home-youtube">
        {t("youtube")} <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">{t("youtubeLink")}</a>
      </p>
    </div>
  );
}
