import Image from "next/image";
import { useTranslations } from "next-intl";
import type { GameData } from "@/app/[locale]/games/_types/GameData";
import { isClip } from "@/lib/devlogText";
import { Clip } from "./Clip";

/** Gameplay loops and stills with a name and one line about what happens in each. */
export function GameClips({ slug, clips }: { slug: string; clips: NonNullable<GameData["clips"]> }) {
  const t = useTranslations(`games.items.${slug}.clips`);
  return (
    <ul className="clips">
      {clips.map(({ key, src }) => (
        <li key={key}>
          {isClip(src)
            ? <Clip src={src} alt={t(`${key}.text`)} />
            : <Image src={src} alt="" width={1280} height={720} sizes="(max-width: 860px) 100vw, 400px" />}
          <h3>{t(`${key}.title`)}</h3>
          <p>{t(`${key}.text`)}</p>
        </li>
      ))}
    </ul>
  );
}
