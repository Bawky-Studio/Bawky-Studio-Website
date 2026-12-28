import "server-only";
import fs from "fs";
import path from "path";
import { headers } from "next/headers";
import { projects, type Post, type PostFields, type Project } from "./devlogTypes";

/** Posts are Markdown files, so publishing one is the same as deploying the site. */
const postDir = path.join(process.cwd(), "content", "devlog");
const imageDir = path.join(process.cwd(), "public", "images", "devlog");

const slugPattern = /^\d{8}-\d+$/;
const imageTypes: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

const isProject = (value: string): value is Project => Object.hasOwn(projects, value);
const postPath = (slug: string) => path.join(postDir, `${slug}.md`);

function parse(slug: string, source: string): Post {
  const [, head = "", body = source] = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/) ?? [];
  const fields: Record<string, string> = {};
  for (const line of head.split("\n")) {
    const colon = line.indexOf(":");
    if (colon > 0) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return {
    slug,
    title: fields.title || slug,
    date: isDate(fields.date) ? fields.date : `${slug.slice(0, 4)}-${slug.slice(4, 6)}-${slug.slice(6, 8)}`,
    project: isProject(fields.project ?? "") ? (fields.project as Project) : "etc",
    author: fields.author ?? "",
    body: body.trim(),
  };
}

export function getPost(slug: string): Post | null {
  if (!slugPattern.test(slug) || !fs.existsSync(postPath(slug))) return null;
  return parse(slug, fs.readFileSync(postPath(slug), "utf-8"));
}

function slugs() {
  if (!fs.existsSync(postDir)) return [];
  return fs.readdirSync(postDir).filter((file) => file.endsWith(".md")).map((file) => file.slice(0, -3)).filter((slug) => slugPattern.test(slug));
}

/** Newest first. */
export function getPosts(project?: string): Post[] {
  return slugs()
    .map((slug) => getPost(slug)!)
    .filter((post) => !project || post.project === project)
    .sort((a, b) => b.date.localeCompare(a.date) || b.slug.localeCompare(a.slug, "en", { numeric: true }));
}

/**
 * Writing is only possible on the computer running `next dev`, opened as localhost.
 * The deployed site is read-only, so it needs no login.
 */
export async function canWrite() {
  if (process.env.NODE_ENV !== "development") return false;
  const host = (await headers()).get("host") ?? "";
  return /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
}

/** For API routes: also turns away requests that another website makes from the same browser. */
export async function canWriteFromHere() {
  const list = await headers();
  return (await canWrite()) && list.get("origin") === `http://${list.get("host")}`;
}

function isDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

const oneLine = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

/** Returns null if a required field is missing or malformed. */
export function readFields(input: Record<string, unknown>): PostFields | null {
  const title = oneLine(input.title);
  const project = oneLine(input.project);
  const body = typeof input.body === "string" ? input.body.replace(/\r\n/g, "\n").trim() : "";
  if (!title || !body || !isDate(input.date) || !isProject(project)) return null;
  return { title, body, project, date: input.date, author: oneLine(input.author) };
}

/** Saves over an existing post, or creates one when there is no slug. */
export function savePost({ title, date, project, author, body }: PostFields, slug?: string) {
  if (!slug) {
    const day = date.replaceAll("-", "");
    const used = slugs().filter((name) => name.startsWith(`${day}-`)).map((name) => Number(name.slice(9)));
    slug = `${day}-${Math.max(0, ...used) + 1}`;
  }
  fs.mkdirSync(postDir, { recursive: true });
  fs.writeFileSync(postPath(slug), `---\ntitle: ${title}\ndate: ${date}\nproject: ${project}\nauthor: ${author}\n---\n\n${body}\n`);
  return slug;
}

export function deletePost(slug: string) {
  fs.rmSync(postPath(slug));
}

/** Returns the public URL, or null if the file is not a supported image type. */
export function saveImage(type: string, data: Buffer) {
  const extension = imageTypes[type];
  if (!extension || !data.length) return null;
  const name = `${Date.now()}.${extension}`;
  fs.mkdirSync(imageDir, { recursive: true });
  fs.writeFileSync(path.join(imageDir, name), data, { flag: "wx" });
  return `/images/devlog/${name}`;
}
