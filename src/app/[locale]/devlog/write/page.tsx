import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { canWrite, getPost } from "@/lib/devlog";
import { authors, projectKeys, type PostFields } from "@/lib/devlogTypes";
import { DevlogEditor } from "../../../../../components/DevlogEditor";

export const metadata: Metadata = { robots: { index: false } };

export default async function WritePage({ searchParams }: { searchParams: Promise<{ post?: string; project?: string }> }) {
  if (!(await canWrite())) notFound();
  const { post: slug, project } = await searchParams;
  const post = slug ? getPost(slug) : null;
  if (slug && !post) notFound();

  const blank: PostFields = {
    title: "",
    date: new Intl.DateTimeFormat("sv-SE").format(new Date()),
    project: projectKeys.find((key) => key === project) ?? "loaded",
    author: authors[0],
    body: "",
  };
  return <div className="on-green"><DevlogEditor key={slug ?? "new"} slug={post?.slug} initial={post ?? blank} /></div>;
}
