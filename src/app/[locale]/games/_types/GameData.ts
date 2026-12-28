/** Text shown to players lives in src/locales under games.items.<slug>. */
export interface GameData {
  title: string;
  image: string;
  team: string[];
  /** Real gameplay captures, shown below the key art. */
  screenshots?: string[];
  /** YouTube embed URL. */
  trailerUrl?: string;
  steamUrl?: string;
}
