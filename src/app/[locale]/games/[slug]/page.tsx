import { notFound } from "next/navigation";
import GameDetail from "../_components/GameDetail";
import { games } from "../_data/gameData";

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(games, slug)) notFound();
  return <GameDetail slug={slug} data={games[slug]} />;
}
