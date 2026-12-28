import { useTranslations } from "next-intl";
import { getPosts } from "@/lib/devlog";
import { DevlogLatest } from "../../../../components/DevlogList";
import { GameShowcase } from "../../../../components/GameShowcase";

export default function GamesPage() {
  const t = useTranslations("games");
  return (
    <div className="on-ink">
      <h1 className="page-title">{t("title")}</h1>
      <GameShowcase linkLabel={t("more")} priority />
      <DevlogLatest posts={getPosts()} />
    </div>
  );
}
