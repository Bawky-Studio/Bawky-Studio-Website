import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { canWrite, getPost, getPosts } from "@/lib/devlog";
import { excerpt, firstImage, posterOf } from "@/lib/devlogText";
import { projects } from "@/lib/devlogTypes";
import { crew } from "../../../../../components/Crew";
import { DevlogMeta } from "../../../../../components/DevlogMeta";
import { Markdown, headings } from "../../../../../components/Markdown";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);
  if (!post) return {};
  const title = `${post.title} | CHICKEN WIND`;
  const description = excerpt(post);
  return {
    title,
    description,
    openGraph: { title, description, siteName: "CHICKEN WIND", type: "article", publishedTime: post.date, images: [posterOf(firstImage(post) ?? "/images/og.jpg")] },
  };
}

export default async function DevlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  const post = getPost(slug, locale);
  if (!post) notFound();
  const t = await getTranslations("devlog");
  // A post without a translation is shown in Korean on the other sites too.
  const { lang } = post;
  const koreanOnly = lang === "ko" && locale !== "ko";
  const writer = crew.find(({ name }) => name === post.author);
  const contents = headings(post.body);
  const siblings = getPosts(locale, post.project);
  const at = siblings.findIndex((other) => other.slug === slug);
  const around = [
    { label: t("older"), post: siblings[at + 1] },
    { label: t("newer"), post: siblings[at - 1] },
  ];

  return (
    <article className="post">
      <header className="post-top">
        <div className="wind-mark" aria-hidden="true" />
        <div className="post-words">
          <Link href={`/devlog?project=${post.project}`}>{t("projectTitle", { project: projects[post.project] ?? t("etc") })}</Link>
          <h1 lang={lang}>{post.title}</h1>
          <DevlogMeta post={post} />
          {koreanOnly && <p className="post-note">{t("koreanOnly")}</p>}
        </div>
        {writer && <Image className={`post-writer writer-${writer.key}`} src={writer.image} alt="" width={writer.size[0]} height={writer.size[1]} sizes="260px" priority />}
      </header>

      <div className="paper">
        {contents.length > 1 && (
          <nav className="toc" aria-label={t("contents")}>
            <p>{t("contents")}</p>
            <ul lang={lang}>
              {contents.map(({ id, level, text }) => <li key={id} className={`level-${level}`}><a href={`#${id}`}>{text}</a></li>)}
            </ul>
          </nav>
        )}
        <div className="post-body" lang={lang}><Markdown source={post.body} /></div>
      </div>

      <footer>
        <nav className="around">
          {around.map(({ label, post: other }) => other && (
            <Link key={label} href={`/devlog/${other.slug}`}><small>{label}</small><strong lang={other.lang}>{other.title}</strong></Link>
          ))}
        </nav>
        <p>
          <Link href={`/devlog?project=${post.project}`}>{t("back")}</Link>
          {(await canWrite()) && <Link href={`/devlog/write?post=${slug}`}>{t("edit")}</Link>}
        </p>
      </footer>
    </article>
  );
}
