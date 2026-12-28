import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { pageMeta } from "@/lib/site";
import GameDetail from "../_components/GameDetail";
import { games } from "../_data/gameData";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!Object.hasOwn(games, slug)) return {};
  const t = await getTranslations("games");
  return pageMeta(games[slug].title, t(`items.${slug}.description`), games[slug].image);
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  if (!Object.hasOwn(games, slug)) notFound();
  return <GameDetail slug={slug} data={games[slug]} />;
}
