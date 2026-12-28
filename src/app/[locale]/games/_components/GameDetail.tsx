import Image from "next/image";
import { useTranslations } from "next-intl";
import { getPosts } from "@/lib/devlog";
import { DevlogLatest } from "../../../../../components/DevlogList";
import { GameClips } from "../../../../../components/GameClips";
import type { GameData } from "../_types/GameData";

export default function GameDetail({ slug, data }: { slug: string; data: GameData }) {
  const t = useTranslations("games");
  const posts = getPosts(slug);
  return (
    <article className="game on-ink">
      <Image className="game-art" src={data.image} alt={t("keyArtAlt")} width={1920} height={960} sizes="100vw" priority />
      <div className="game-body">
        <h1><span className="sr-only">{data.title}, </span>{t(`items.${slug}.headline`)}</h1>
        <p className="game-about">{t(`items.${slug}.about`)}</p>
        <dl>
          <dt>{t("team")}</dt>
          <dd>{data.team.join(", ")}</dd>
        </dl>
        {data.steamUrl && <a className="button" href={data.steamUrl} target="_blank" rel="noopener noreferrer">Steam</a>}
      </div>
      {data.clips && <GameClips slug={slug} clips={data.clips} />}
      {data.trailerUrl && <iframe className="video" src={data.trailerUrl} title={data.title} allowFullScreen />}
      {data.screenshots?.map((src) => (
        <Image key={src} className="game-shot" src={src} alt="" width={1920} height={1080} sizes="100vw" />
      ))}
      {posts.length > 0 && <DevlogLatest posts={posts} />}
    </article>
  );
}
