import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { pageMeta } from "@/lib/site";
import { Crew } from "../../../../components/Crew";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("team");
  return pageMeta(t("title"), t("description"));
}

export default function About() {
  const t = useTranslations("team");
  return (
    <div className="on-yellow">
      <h1 className="page-title">{t("title")}</h1>
      <Crew />
    </div>
  );
}
