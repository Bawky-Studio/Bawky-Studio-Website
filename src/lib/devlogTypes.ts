/** What a post can be filed under. "etc" is labelled in src/locales. */
export const projects = { loaded: "LOADED", parrage: "PARRAGE", kalivra: "Kalivra", event: "EVENT", etc: null } as const;
export type Project = keyof typeof projects;
export const projectKeys = Object.keys(projects) as Project[];

export const authors = ["Bawky", "Chicken_Triceps"] as const;

/** Korean is the original. Each of these is a translation in its own file next to the post. */
export const translationLocales = ["en", "ja"] as const;
export type TranslationLocale = (typeof translationLocales)[number];

export interface PostFields extends Partial<Record<TranslationLocale, Translation>> {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  project: Project;
  author: string;
  body: string;
}
export interface Translation {
  title: string;
  body: string;
}
export interface Post extends PostFields {
  slug: string;
  /** The language the title and body are in. */
  lang: "ko" | TranslationLocale;
}
