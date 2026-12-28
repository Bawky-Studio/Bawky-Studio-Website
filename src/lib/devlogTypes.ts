/** Projects a post can be filed under. "etc" is labelled in src/locales. */
export const projects = { loaded: "LOADED", kalivra: "Kalivra", etc: null } as const;
export type Project = keyof typeof projects;
export const projectKeys = Object.keys(projects) as Project[];

/** Page color of each project, the same one its own page uses. */
export const grounds: Record<Project, string> = { loaded: "on-ink", kalivra: "on-tool", etc: "on-green" };

export const authors = ["Bawky", "Chicken_Triceps"] as const;

export interface PostFields {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  project: Project;
  author: string;
  body: string;
}
export interface Post extends PostFields {
  slug: string;
}
