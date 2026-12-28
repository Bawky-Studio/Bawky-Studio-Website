import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getPosts } from "@/lib/devlog";
import { crew } from "../../../../components/Crew";
import { DevlogLatest } from "../../../../components/DevlogList";
import { GameClips } from "../../../../components/GameClips";
import { GameShowcase } from "../../../../components/GameShowcase";
import { Gust, GustLine } from "../../../../components/Gust";
import { YOUTUBE_URL } from "../../../../components/links";
import { games } from "../games/_data/gameData";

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

      <GameShowcase linkLabel={t("loadedLink")}>
        <GameClips slug="loaded" clips={games.loaded.clips!.slice(0, 3)} />
      </GameShowcase>

      <DevlogLatest posts={getPosts()} />

      <p className="home-youtube">
        {t("youtube")} <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">{t("youtubeLink")}</a>
      </p>
    </div>
  );
}
