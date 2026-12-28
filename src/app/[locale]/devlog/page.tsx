import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { canWrite, getPosts } from "@/lib/devlog";
import { excerpt, firstImage, isClip } from "@/lib/devlogText";
import { grounds, projectKeys, projects } from "@/lib/devlogTypes";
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
  const about = {
    loaded: { text: t("games.items.loaded.description"), href: "/games/loaded" },
    kalivra: { text: t("tools.lead"), href: "/programs" },
    etc: null,
  };
  const intro = project && about[project];

  return (
    <div className={`${project ? grounds[project] : "on-green"} board`}>
      {/* Keyed so that switching tabs gives Gust the new title to move. */}
      <Gust key={project ?? "all"} className="board-top">
        <div>
          <h1><GustLine text={project ? t("devlog.projectTitle", { project: name(project) }) : t("devlog.title")} /></h1>
          <p>
            {intro ? intro.text : t("devlog.description")}
            {intro && <> <Link href={intro.href}>{t("devlog.about", { project: name(project) })}</Link></>}
          </p>
        </div>
        {project === "loaded" && <Image className="board-art" src="/images/loaded-key-art.jpg" alt="" width={1920} height={960} sizes="(max-width: 860px) 100vw, 480px" priority />}
        {project === "kalivra" && <Image className="board-art" src="/images/programs/kalivra-screenshot.png" alt="" width={1920} height={1040} sizes="(max-width: 860px) 100vw, 480px" priority />}
        {!intro && (
          <div className="board-chickens" aria-hidden="true">
            {crew.map(({ key, image, size }) => (
              <Image key={key} className={`board-${key}`} data-gust src={image} alt="" width={size[0]} height={size[1]} sizes="320px" priority />
            ))}
          </div>
        )}
      </Gust>

      <div className="board-bar">
        <nav className="tabs" aria-label={t("devlog.filter")}>
          <Link href="/devlog" aria-current={project ? undefined : "page"}>{t("devlog.everything")}<small>{all.length}</small></Link>
          {projectKeys.map((key) => (
            <Link key={key} href={`/devlog?project=${key}`} aria-current={key === project ? "page" : undefined}>
              {name(key)}<small>{all.filter((post) => post.project === key).length}</small>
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
