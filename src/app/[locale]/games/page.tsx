import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { pageMeta } from "@/lib/site";
import { GameInfo } from "../../../../components/GameInfo";
import { GameShowcase } from "../../../../components/GameShowcase";
import { PageHead } from "../../../../components/PageHead";
import { games } from "./_data/gameData";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("games");
  return pageMeta(t("title"), t("lead"));
}

export default function GamesPage() {
  const t = useTranslations("games");
  return (
    <div>
      <PageHead title={t("title")} lead={t("lead")} />
      <div className="projects ink">
        {Object.entries(games).map(([slug, { title }]) => (
          <GameShowcase key={slug} slug={slug} linkLabel={t("more", { title: title.split(":")[0] })}>
            <GameInfo slug={slug} />
          </GameShowcase>
        ))}
      </div>
    </div>
  );
}
