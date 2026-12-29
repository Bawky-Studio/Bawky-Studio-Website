/** Text shown to players lives in src/locales under games.items.<slug>. */
export interface GameData {
  title: string;
  image: string;
  team: string[];
  /** Short gameplay loops (.mp4) or stills. Each has a caption under games.items.<slug>.clips.<key>. */
  clips?: { key: string; src: string }[];
  /** Real gameplay captures, shown below the loops. */
  screenshots?: string[];
  /** YouTube embed URL. */
  trailerUrl?: string;
  steamUrl?: string;
}
