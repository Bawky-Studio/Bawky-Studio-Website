import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { pageMeta } from "@/lib/site";
import { Crew } from "../../../../components/Crew";
import { PageHead } from "../../../../components/PageHead";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("team");
  return pageMeta(t("title"), t("description"));
}

export default function About() {
  const t = useTranslations("team");
  return (
    <div className="fill">
      <PageHead title={t("title")} lead={t("description")} />
      <Crew />
    </div>
  );
}
