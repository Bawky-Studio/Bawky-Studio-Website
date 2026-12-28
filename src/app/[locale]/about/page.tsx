import { useTranslations } from "next-intl";
import { Crew } from "../../../../components/Crew";

export default function About() {
  const t = useTranslations("team");
  return (
    <div className="on-yellow">
      <h1 className="page-title">{t("title")}</h1>
      <Crew />
    </div>
  );
}
