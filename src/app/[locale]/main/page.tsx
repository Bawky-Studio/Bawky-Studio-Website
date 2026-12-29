import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getPosts } from "@/lib/devlog";
import { crew } from "../../../../components/Crew";
import { DevlogLatest } from "../../../../components/DevlogList";
import { GameInfo } from "../../../../components/GameInfo";
import { GameShowcase } from "../../../../components/GameShowcase";
import { Gust, GustLine } from "../../../../components/Gust";
import { YOUTUBE_URL } from "../../../../components/links";

export default function Home() {
  const t = useTranslations("home");
  const locale = useLocale();
  return (
    <div className="home">
      <Gust className="hero">
        <div className="wind-mark" aria-hidden="true" />
        <h1>{(t.raw("title") as string[]).map((line) => <GustLine key={line} text={line} />)}</h1>
        <div className="hero-intro">
          <p>{t("intro")}</p>
          <Link href="/games" className="button">{t("projectsLink")}</Link>
        </div>
        <div className="hero-chickens" aria-hidden="true">
          {crew.map(({ key, image, size }) => (
            <Image key={key} className={`hero-${key}`} data-gust src={image} alt="" width={size[0]} height={size[1]} sizes="50vw" priority />
          ))}
        </div>
      </Gust>

      <GameShowcase slug="loaded" linkLabel={t("loadedLink")}>
        <GameInfo slug="loaded" />
      </GameShowcase>

      <DevlogLatest posts={getPosts(locale)} />

      <p className="home-youtube">
        {t("youtube")} <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">{t("youtubeLink")}</a>
      </p>
    </div>
  );
}
