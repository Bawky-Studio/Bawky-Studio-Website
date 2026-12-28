import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { pageMeta } from "@/lib/site";
import { Link } from "@/i18n/navigation";
import { averageEvent } from "../averageEvent";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("events.average");
  return pageMeta(t("title"), t("summary"));
}

export default function AvgNumberEventPage() {
  const t = useTranslations("events.average");
  const { average, closest, lowest, videoUrl } = averageEvent;
  return (
    <div className="on-orange">
      <h1 className="page-title">{t("title")}</h1>
      <div className="event-lead">
        <p>{t("summary")}</p>
        <p className="event-meta">{t("period")}</p>
      </div>

      <p className="number-label">{t("averageLabel")}</p>
      <p className="giant-number">{average}</p>

      <dl className="winners">
        <div>
          <dt>{t("closest")}</dt>
          <dd><strong>{closest.number}</strong>{closest.user}<small>{t("closestNote", { diff: closest.diff })}</small></dd>
        </div>
        <div>
          <dt>{t("lowest")}</dt>
          <dd><strong>{lowest.number}</strong>{lowest.user}</dd>
        </div>
      </dl>

      <section className="event-video">
        <h2>{t("video")}</h2>
        <iframe className="video" src={videoUrl} title={t("video")} allowFullScreen />
        <Link href="/events" className="back">{t("back")}</Link>
      </section>
    </div>
  );
}
