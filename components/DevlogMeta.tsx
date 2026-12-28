import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { readMinutes } from "@/lib/devlogText";
import type { Post } from "@/lib/devlogTypes";
import { crew } from "./Crew";
import { formatDate } from "./DevlogList";

/** Who wrote a post, when, and how long it takes to read. */
export function DevlogMeta({ post }: { post: Post }) {
  const t = useTranslations("devlog");
  const locale = useLocale();
  const member = crew.find(({ name }) => name === post.author);
  return (
    <p className="post-meta">
      {member && <Image className={`avatar avatar-${member.key}`} src={member.image} alt="" width={member.size[0]} height={member.size[1]} sizes="80px" />}
      {post.author && <strong>{post.author}</strong>}
      <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
      <span>{t("readTime", { minutes: readMinutes(post) })}</span>
    </p>
  );
}
