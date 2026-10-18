"use client";
import { useLocale } from "next-intl";
export function Crew() {
 const ko=useLocale()==='ko';
 const members=[{name:'Bawky',role:'GAME DESIGN',image:'/images/team-bawky-transparent.png',text:ko?'작은 아이디어를 커다란 소동으로.':'Little ideas. Big adventures.'},{name:'Chicken_Triceps',role:'PROGRAMMING',image:'/images/team-triceps-transparent.png',text:ko?'상상 속의 움직임을 플레이로.':'Making the moving parts come alive.'},{name:'ika',role:'MARKETING',image:'/images/team-ika-transparent.png',text:ko?'우리의 이야기를 더 멀리.':'Taking our stories a little further.'}];
 return <section className="cw-crew" id="crew"><div className="cw-section-top"><div><span className="cw-eyebrow">THE PEOPLE BEHIND THE CHAOS</span><h2>MEET THE FLOCK<span>.</span></h2></div></div><div className="cw-crew-grid">{members.map((m,i)=><article key={m.name} className={`cw-person cw-person-${i}`}><div className="cw-portrait"><span className="cw-person-number">0{i+1}</span><img src={m.image} alt={m.name} loading="lazy"/><span className="cw-portrait-star" aria-hidden="true">✳</span></div><div className="cw-person-caption"><span className="cw-eyebrow">{m.role}</span><h3>{m.name}</h3><p>{m.text}</p></div></article>)}</div></section>;
}
