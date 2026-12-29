import type { Post } from "./devlogTypes";

const picture = /!\[[^\]]*\]\(([^)\s]+)\)/;

/** Posts can hold short .mp4 loops as well as images: ![description](/images/devlog/name.mp4) */
export const isClip = (src: string) => src.endsWith(".mp4");
export const posterOf = (src: string) => src.replace(/\.mp4$/, ".jpg");

export const firstImage = (post: Post) => post.body.match(picture)?.[1];

/** The post as running text, without headings, code, images or Markdown marks. */
function plain(body: string) {
  return body
    .replace(/^```[\s\S]*?^```/gm, "")
    .replace(/^#{1,3}\s.*$|^\s*(?:[-*]|\d+[.)])\s+|^>\s?|^-{3,}$/gm, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+|[*`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export const excerpt = (post: Post, length = 160) => plain(post.body).slice(0, length);

/** About 500 Korean or Japanese characters or 1,000 Latin letters a minute. */
export function readMinutes({ body }: Post) {
  const dense = body.match(/[가-힣ぁ-ヿ一-鿿]/g)?.length ?? 0;
  return Math.max(1, Math.round(dense / 500 + (body.length - dense) / 1000));
}
