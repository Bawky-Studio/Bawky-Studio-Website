import Image from "next/image";
import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { pageMeta } from "@/lib/site";
import { PageHead } from "../../../../components/PageHead";

const repo = "https://github.com/DevBawky/Kalivra";
const release = `${repo}/releases/download/v1.0.1`;
const features = [
  { key: "graph", width: 1151, height: 632 },
  { key: "stats", width: 342, height: 425 },
  { key: "effects", width: 317, height: 562 },
  { key: "log", width: 476, height: 49 },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("tools");
  return pageMeta(t("title"), t("lead"), "/images/programs/kalivra-screenshot.png");
}

export default function ProgramsPage() {
  const t = useTranslations("tools");
  const downloads = [
    { name: "Windows", file: "Windows_Kalivra-Setup-1.0.1.exe", detail: ".exe" },
    { name: "macOS", file: "Mac_Kalivra-1.0.1-arm64.dmg", detail: `${t("mac")}, .dmg` },
    { name: "Linux", file: "Linux_Kalivra-1.0.1.AppImage", detail: ".AppImage" },
  ];
  return (
    <div>
      <PageHead title={t("title")} lead={<>
        <p>{t("lead")}</p>
        <p className="tool-actions">
          <a href="#downloads" className="button">{t("download")}</a>
          <a href={repo} target="_blank" rel="noopener noreferrer">{t("source")}</a>
        </p>
      </>} />

      <div className="tool-stage ink">
        <Image className="tool-screen" src="/images/programs/kalivra-screenshot.png" alt={t("screenshotAlt")} width={1920} height={1040} sizes="(max-width: 1280px) 100vw, 1200px" priority />

        <div className="tool-features">
          {features.map(({ key, width, height }) => (
            <section key={key} className={`feature-${key}`}>
              <div>
                <h2>{t(`features.${key}.title`)}</h2>
                <p>{t(`features.${key}.text`)}</p>
              </div>
              <Image src={`/images/programs/kalivra-${key}.png`} alt="" width={width} height={height} />
            </section>
          ))}
      </div>

      <section className="tool-more">
        <h2>{t("moreTitle")}</h2>
        <ul>{(t.raw("more") as string[]).map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      </div>

      <section id="downloads" className="downloads">
        <h2>{t("downloadTitle")}</h2>
        <p>{t("downloadText")}</p>
        <ul>
          {downloads.map(({ name, file, detail }) => (
            <li key={name}><a href={`${release}/${file}`}>{name}<span>{detail}</span></a></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
