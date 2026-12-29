import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPosts } from "@/lib/devlog";
import { SITE_URL } from "@/lib/site";
import { games } from "./[locale]/games/_data/gameData";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; lastModified?: string }[] = [
    ...["/main", "/games", "/devlog", "/about", "/programs", "/events", "/events/avg-number"].map((path) => ({ path })),
    ...Object.keys(games).map((slug) => ({ path: `/games/${slug}` })),
    ...getPosts().map(({ slug, date }) => ({ path: `/devlog/${slug}`, lastModified: date })),
  ];
  return pages.flatMap(({ path, lastModified }) => routing.locales.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    lastModified,
    alternates: { languages: Object.fromEntries(routing.locales.map((other) => [other, `${SITE_URL}/${other}${path}`])) },
  })));
}
