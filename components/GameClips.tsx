import { useTranslations } from "next-intl";
import type { GameData } from "@/app/[locale]/games/_types/GameData";
import { Clip } from "./Clip";

/** Gameplay loops with a name and one line about what happens in each. */
export function GameClips({ slug, clips }: { slug: string; clips: NonNullable<GameData["clips"]> }) {
  const t = useTranslations(`games.items.${slug}.clips`);
  return (
    <ul className="clips">
      {clips.map(({ key, src }) => (
        <li key={key}>
          <Clip src={src} alt={t(`${key}.text`)} />
          <h3>{t(`${key}.title`)}</h3>
          <p>{t(`${key}.text`)}</p>
        </li>
      ))}
    </ul>
  );
}
