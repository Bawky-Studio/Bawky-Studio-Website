import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { pageMeta } from "@/lib/site";
import { Link } from "@/i18n/navigation";
import { PageHead } from "../../../../components/PageHead";
import { averageEvent } from "./averageEvent";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("events");
  return pageMeta(t("title"), t("intro"));
}

export default function EventsPage() {
  const t = useTranslations("events");
  return (
    <div>
      <PageHead title={t("title")} lead={t("intro")} />

      <article className="event">
        <p className="giant-number"><span className="sr-only">{t("average.averageLabel")} </span>{averageEvent.average}</p>
        <div className="event-body">
          <h2>{t("average.title")}</h2>
          <div>
            <p className="event-meta">{t("closed")}, {t("average.period")}</p>
            <p>{t("average.summary")}</p>
            <Link href="/events/avg-number" className="button">{t("average.link")}</Link>
          </div>
        </div>
      </article>

      <article className="event event-next">
        <div className="event-body">
          <h2>{t("qdc.title")}</h2>
          <div>
            <p className="event-meta">{t("upcoming")}</p>
            <p className="whitespace-pre-line">{t("qdc.summary")}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
