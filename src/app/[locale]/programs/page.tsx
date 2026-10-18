"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowDown, ArrowUpRight, Download, Github, Monitor, Apple, Terminal, SlidersHorizontal, ChartNoAxesCombined, FlaskConical } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

const release = "https://github.com/DevBawky/Kalivra/releases";
const downloads = [
  { name: "Windows", file: "Windows_Kalivra-Setup-1.0.1.exe", detail: ".exe", Icon: Monitor },
  { name: "macOS", file: "Mac_Kalivra-1.0.1-arm64.dmg", detail: "Apple Silicon · .dmg", Icon: Apple },
  { name: "Linux", file: "Linux_Kalivra-1.0.1.AppImage", detail: ".AppImage", Icon: Terminal },
];

export default function ProgramsPage() {
  const ko = useLocale() === "ko";
  const t = useTranslations("programs");
  const features = [
    { Icon: SlidersHorizontal, title: ko ? "조정하고" : "TWEAK", text: ko ? "게임 밸런스 데이터를 GUI에서 다뤄보세요." : "Work with game balance data in a visual interface." },
    { Icon: FlaskConical, title: ko ? "실험하고" : "EXPERIMENT", text: ko ? "값을 바꾸고 시뮬레이션으로 확인하세요." : "Change the numbers. Run the simulation." },
    { Icon: ChartNoAxesCombined, title: ko ? "발견하세요" : "DISCOVER", text: ko ? "설명할 수 있는 데이터로 균형을 찾아보세요." : "Find your balance with data you can explain." },
  ];
  return <div className="cw-programs">
    <section className="cw-tools-intro" data-cw-reveal>
      <div><span className="cw-eyebrow">THE STUDIO TOOLBOX / 01</span><h1>SIDE QUESTS<span>.</span></h1></div>
      <p>{ko ? <>게임을 만들다가, 도구도 만듭니다.<br/>우리의 작업대에서 꺼낸 작은 실험들.</> : <>Sometimes making games means making tools.<br/>Little experiments, straight from our workbench.</>}</p>
    </section>
    <section className="cw-kalivra">
      <div className="cw-kalivra-copy" data-cw-reveal>
        <span className="cw-tool-label"><span/> OPEN SOURCE · GAME DEV TOOL</span>
        <div className="cw-kalivra-title"><Image src="/images/programs/kalivra-logo.png" alt="" width={72} height={72} priority/><h2>Kalivra<span>↗</span></h2></div>
        <p className="cw-kalivra-lead">{ko ? <>밸런스의 감을,<br/><em>눈에 보이는 데이터로.</em></> : <>A feel for balance.<br/><em>Backed by real data.</em></>}</p>
        <p className="cw-kalivra-description">{t("items.kalivra.description").replace(/<br\s*\/?>/gi, " ")}</p>
        <div className="cw-kalivra-actions"><a href="#downloads" className="cw-button">{ko ? "무료 다운로드" : "FREE DOWNLOAD"}<ArrowDown size={18}/></a><a href={release + "/tag/v1.0.1"} target="_blank" rel="noopener noreferrer" className="cw-text-link"><Github size={16}/> GITHUB <ArrowUpRight size={15}/></a></div>
        <div className="cw-tool-meta"><span>VERSION 1.0.1</span><span>WINDOWS / macOS / LINUX</span></div>
      </div>
      <figure className="cw-tool-preview" data-cw-reveal data-motion-delay="100">
        <div className="cw-preview-stage"><span className="cw-preview-note">LESS GUESSWORK. MORE PLAY.</span><div className="cw-tool-window"><div className="cw-tool-window-bar"><span><i/><i/><i/></span><span>KALIVRA — BALANCE LAB</span><ArrowUpRight size={13}/></div><Image src="/images/programs/kalivra-screenshot.png" alt={ko ? "Kalivra의 게임 밸런스 데이터 편집 및 시뮬레이션 분석 화면" : "Kalivra game balance editor and simulation analysis"} width={1920} height={1040} sizes="(max-width: 900px) 90vw, 52vw" priority/></div><span className="cw-preview-spark" aria-hidden="true">✳</span><span className="cw-preview-stamp">MADE FOR<br/><strong>THE MAKERS.</strong></span></div>
        <figcaption>FIG. 02 — A LITTLE ORDER IN THE CHAOS.</figcaption>
      </figure>
    </section>
    <section className="cw-tool-features" aria-label={ko ? "Kalivra 주요 기능" : "Kalivra features"}>{features.map(({ Icon, title, text }, index) => <article key={index} data-cw-reveal data-motion-delay={index * 70}><span className="cw-feature-number">0{index + 1}</span><Icon size={24} strokeWidth={1.6}/><h3>{title}</h3><p>{text}</p></article>)}</section>
    <section id="downloads" className="cw-downloads" data-cw-reveal><div className="cw-section-top"><div><span className="cw-eyebrow">TAKE IT FOR A SPIN</span><h2>{ko ? "작업대에 데려가세요" : "YOUR NEXT EXPERIMENT"}<span>.</span></h2></div><p>{ko ? "사용하는 운영체제를 선택하세요." : "Pick your platform. Start experimenting."}<br/><span className="cw-download-version">Kalivra v1.0.1</span></p></div><div className="cw-download-grid">{downloads.map(({ name, file, detail, Icon }) => <a key={name} href={release + "/download/v1.0.1/" + file} target="_blank" rel="noopener noreferrer" className="cw-download-card" aria-label={`${name} ${ko ? "다운로드" : "download"} ${detail}`}><Icon size={28} strokeWidth={1.7}/><span><strong>{name}</strong><small>{detail}</small></span><Download size={19}/></a>)}</div><p className="cw-download-footnote"><Github size={14}/>{ko ? "소스 코드와 릴리스 정보는 " : "Source code and release details on "}<a href={release + "/tag/v1.0.1"} target="_blank" rel="noopener noreferrer">GitHub ↗</a>{ko ? "에서 확인할 수 있습니다." : "."}</p></section>
    <section className="cw-tool-end" data-cw-reveal><span className="cw-eyebrow">THERE’S MORE OUTSIDE THE COOP</span><h2>{ko ? "다음 실험은 함께." : "NEXT EXPERIMENT? YOU’RE IN."}</h2><Link href="/events" className="cw-text-link">{ko ? "커뮤니티 이벤트 둘러보기" : "EXPLORE COMMUNITY EVENTS"}<ArrowUpRight size={18}/></Link><span aria-hidden="true">✳</span></section>
  </div>;
}
