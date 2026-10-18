"use client";
import { useLocale } from "next-intl";
import { GameShowcase } from "../../../../components/GameShowcase";
export default function GamesPage() {
 const ko = useLocale() === 'ko';
 return <section className="cw-games cw-games-page"><div className="cw-section-top"><div><span className="cw-eyebrow">STRAIGHT FROM THE COOP</span><h1>OUR GAMES<span>.</span></h1></div><span className="cw-eyebrow">CHICKEN WIND / {ko ? '게임' : 'GAMES'}</span></div><GameShowcase/></section>;
}
