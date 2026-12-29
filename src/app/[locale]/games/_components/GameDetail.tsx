import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { getPosts } from "@/lib/devlog";
import { DevlogLatest } from "../../../../../components/DevlogList";
import { GameClips } from "../../../../../components/GameClips";
import { PageHead } from "../../../../../components/PageHead";
import type { GameData } from "../_types/GameData";

export default function GameDetail({ slug, data }: { slug: string; data: GameData }) {
  const t = useTranslations("games");
  const posts = getPosts(useLocale(), slug);
  return (
    <article className="game">
      <PageHead title={t(`items.${slug}.headline`)} hiddenPrefix={`${data.title}, `} long>
        <div className="page-side">
          <p>{t(`items.${slug}.about`)}</p>
          <dl>
            <dt>{t("team")}</dt>
            <dd>{data.team.join(", ")}</dd>
          </dl>
          {data.steamUrl && <a className="button" href={data.steamUrl} target="_blank" rel="noopener noreferrer">Steam</a>}
        </div>
      </PageHead>

      <div className="game-stage ink">
        <Image className="game-art" src={data.image} alt={t(`items.${slug}.artAlt`)} width={1920} height={960} sizes="100vw" priority />
        {data.clips && <GameClips slug={slug} clips={data.clips} />}
        {data.trailerUrl && <iframe className="video" src={data.trailerUrl} title={data.title} loading="lazy" allowFullScreen />}
        {data.screenshots?.map((src) => (
          <Image key={src} className="game-shot" src={src} alt="" width={1920} height={1080} sizes="100vw" />
        ))}
      </div>
      {posts.length > 0 && <DevlogLatest posts={posts} />}
    </article>
  );
}
