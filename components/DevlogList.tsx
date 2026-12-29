import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { projects, type Post } from "@/lib/devlogTypes";

export const formatDate = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

export function DevlogList({ posts }: { posts: Post[] }) {
  const t = useTranslations("devlog");
  const locale = useLocale();
  if (!posts.length) return <p className="posts-empty">{t("empty")}</p>;
  return (
    <ul className="posts">
      {posts.map(({ slug, title, lang, date, project }) => (
        <li key={slug}>
          <Link href={`/devlog/${slug}`}>
            <strong lang={lang}>{title}</strong>
            <span>{projects[project] ?? t("etc")}<time dateTime={date}>{formatDate(date, locale)}</time></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Latest posts, shown on the homepage and under each game. */
export function DevlogLatest({ posts }: { posts: Post[] }) {
  const t = useTranslations("devlog");
  return (
    <section className="devlog-latest">
      <div>
        <h2>{t("title")}</h2>
        <Link href="/devlog">{t("all")}</Link>
      </div>
      <DevlogList posts={posts.slice(0, 3)} />
    </section>
  );
}
