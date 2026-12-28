import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { canWrite, getPosts } from "@/lib/devlog";
import { excerpt, firstImage, isClip, postLang } from "@/lib/devlogText";
import { projectKeys, projects } from "@/lib/devlogTypes";
import { Clip } from "../../../../components/Clip";
import { crew } from "../../../../components/Crew";
import { DevlogMeta } from "../../../../components/DevlogMeta";
import { Gust, GustLine } from "../../../../components/Gust";

type Props = { searchParams: Promise<{ project?: string }> };

const findProject = async (searchParams: Props["searchParams"]) => {
  const { project } = await searchParams;
  return projectKeys.find((key) => key === project);
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const t = await getTranslations("devlog");
  const project = await findProject(searchParams);
  const title = project ? t("projectTitle", { project: projects[project] ?? t("etc") }) : t("title");
  return { title: `${title} | CHICKEN WIND`, description: t("description") };
}

export default async function DevlogPage({ searchParams }: Props) {
  const t = await getTranslations();
  const project = await findProject(searchParams);
  const name = (key: (typeof projectKeys)[number]) => projects[key] ?? t("devlog.etc");
  const all = getPosts();
  const posts = project ? all.filter((post) => post.project === project) : all;
  const count = (key: string) => all.filter((post) => post.project === key).length;
  const tabs = projectKeys.filter((key) => key === project || count(key) > 0);
  const koreanOnly = (await getLocale()) === "en" && posts.some((post) => postLang(post) === "ko");

  return (
    <div className="on-green board">
      <Gust className="board-top">
        <div>
          <h1><GustLine text={t("devlog.title")} /></h1>
          <p>{t("devlog.description")}</p>
          {koreanOnly && <p>{t("devlog.koreanOnly")}</p>}
        </div>
        <div className="board-chickens" aria-hidden="true">
          {crew.map(({ key, image, size }) => (
            <Image key={key} className={`board-${key}`} data-gust src={image} alt="" width={size[0]} height={size[1]} sizes="320px" priority />
          ))}
        </div>
      </Gust>

      <div className="board-bar">
        <nav className="tabs" aria-label={t("devlog.filter")}>
          <Link href="/devlog" scroll={false} aria-current={project ? undefined : "page"}>{t("devlog.everything")}<small>{all.length}</small></Link>
          {tabs.map((key) => (
            <Link key={key} href={`/devlog?project=${key}`} scroll={false} aria-current={key === project ? "page" : undefined}>
              {name(key)}<small>{count(key)}</small>
            </Link>
          ))}
        </nav>
        {(await canWrite()) && <Link href={project ? `/devlog/write?project=${project}` : "/devlog/write"}>{t("devlog.write")}</Link>}
      </div>

      {posts.length === 0 && <p className="posts-empty">{t("devlog.empty")}</p>}
      <ul className="articles">
        {posts.map((post) => {
          const image = firstImage(post);
          return (
            <li key={post.slug}>
              {image && (isClip(image)
                ? <Clip src={image} />
                // eslint-disable-next-line @next/next/no-img-element -- posts don't record image sizes
                : <img src={image} alt="" loading="lazy" />)}
              <div>
                {!project && <p className="article-project">{name(post.project)}</p>}
                <h2><Link href={`/devlog/${post.slug}`}>{post.title}</Link></h2>
                <p className="article-excerpt">{excerpt(post)}</p>
                <DevlogMeta post={post} />
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
