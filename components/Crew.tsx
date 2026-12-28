import Image from "next/image";
import { useTranslations } from "next-intl";

export const crew = [
  { key: "bawky", name: "Bawky", image: "/images/team-bawky-transparent.png", size: [1277, 1232] },
  { key: "triceps", name: "Chicken_Triceps", image: "/images/team-triceps-transparent.png", size: [1254, 1254] },
] as const;

/** One full-height panel per member, in the color of the shirt they are wearing. */
export function Crew() {
  const t = useTranslations("team.members");
  return (
    <ul className="crew">
      {crew.map(({ key, name, image, size }) => (
        <li key={key} className={`crew-${key}`}>
          <div>
            <h2>{name}</h2>
            <p>{t(`${key}.role`)}</p>
          </div>
          <q>{t(`${key}.quote`)}</q>
          <Image src={image} alt="" width={size[0]} height={size[1]} sizes="(max-width: 860px) 90vw, 46vw" priority />
        </li>
      ))}
    </ul>
  );
}
