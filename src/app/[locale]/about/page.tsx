"use client";
import { useLocale } from "next-intl";
import { Crew } from "../../../../components/Crew";
import { ChickenArt } from "../../../../components/ChickenArt";
export default function About() { const ko=useLocale()==='ko'; return <div className="cw-about"><section className="cw-about-intro"><div><span className="cw-eyebrow">THIS IS CHICKEN WIND</span><h1>SMALL FLOCK.<br/><span className="cw-red">WILD IDEAS.</span></h1><p>{ko?'미국 카툰의 과감한 표정과 자유로운 움직임에서 영감을 받아, 개성 있는 세계와 손끝에 남는 재미를 만듭니다.':'Inspired by the bold expressions and freewheeling motion of American cartoons, we build worlds with character.'}</p></div><ChickenArt/></section><Crew/></div>; }
