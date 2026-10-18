"use client";

import { ArrowLeft, ArrowUpRight, BellRing } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";

type EventStatus = "active" | "closed" | "upcoming";
interface EventItem {
  title: string;
  desc: string;
  image: string;
  status: EventStatus;
  link: string;
}

export default function EventsPage() {
  const t = useTranslations("events");
  const ko = useLocale() === "ko";
  const events = Object.entries(t.raw("cards") as Record<string, EventItem>);
  const statusLabels: Record<EventStatus, string> = {
    active: ko ? "진행 중" : "NOW PLAYING",
    closed: ko ? "종료" : "CLOSED",
    upcoming: ko ? "준비 중" : "COMING SOON",
  };

  return (
    <div className="cw-events">
      <section className="cw-events-intro" data-cw-reveal>
        <div>
          <span className="cw-eyebrow">THE COMMUNITY NOTICEBOARD</span>
          <h1>LET’S MAKE<br/><span>SOME NOISE!</span></h1>
          <p>{ko ? <>함께 놀면 더 재밌으니까.<br/>CHICKEN WIND의 실험과 소동에 함께하세요.</> : <>Good games. Better company.<br/>Join the experiments and a little friendly chaos.</>}</p>
          <a href="#event-board" className="cw-text-link">{ko ? "이벤트 둘러보기" : "EXPLORE EVENTS"}<ArrowUpRight size={20}/></a>
        </div>
        <div className="cw-event-doodle" aria-hidden="true">
          <span className="cw-doodle-spark">✳</span>
          <div className="cw-doodle-ticket"><span>CHICKEN WIND</span><strong>YOU’RE<br/>INVITED!</strong><span>BRING YOUR CURIOSITY ↗</span></div>
          <span className="cw-doodle-stamp">LET’S<br/>PLAY.</span>
        </div>
      </section>

      <section className="cw-event-board" id="event-board" aria-labelledby="event-board-title">
        <div className="cw-section-top" data-cw-reveal>
          <div><span className="cw-eyebrow">PINNED FROM THE COOP</span><h2 id="event-board-title">COMMUNITY EVENTS<span>.</span></h2></div>
          <span className="cw-event-board-note">{ko ? "작은 실험부터, 다음 소동까지." : "SMALL EXPERIMENTS. SHARED STORIES."}</span>
        </div>
        <div className="cw-event-grid">
          {events.map(([key, event], index) => (
            <article key={key} className={`cw-event-card cw-event-card-${index}`} data-cw-reveal data-motion-delay={index * 70}>
              <div className="cw-event-art">
                <Image src={event.image} alt={event.title} width={1024} height={1024} sizes="(max-width: 700px) 88vw, (max-width: 1100px) 44vw, 30vw"/>
                <span className="cw-event-issue">EVENT / 0{index + 1}</span>
              </div>
              <div className="cw-event-card-body">
                <span className={`cw-event-status cw-event-status-${event.status}`}><span/>{statusLabels[event.status]}</span>
                <h3>{event.title}</h3>
                <div className="cw-event-description" dangerouslySetInnerHTML={{ __html: event.desc }}/>
                <div className="cw-event-card-footer">
                  {event.status === "upcoming" ? <span className="cw-event-soon"><BellRing size={17}/>{ko ? "다음 소식을 기다려주세요" : "STAY TUNED"}</span> : <Link href={event.link} className="cw-event-link">{event.status === "closed" ? (ko ? "이벤트 기록 보기" : "VIEW EVENT RECORD") : (ko ? "이벤트 보러 가기" : "VIEW EVENT")}<ArrowUpRight size={21}/></Link>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cw-event-follow" data-cw-reveal>
        <div><span className="cw-eyebrow">DON’T MISS THE NEXT GUST</span><h2>{ko ? "다음 소식도 함께해요." : "MORE CHAOS TO COME."}</h2><p>{ko ? "새로운 이벤트와 만드는 이야기는 유튜브에서 전합니다." : "Follow our YouTube for new events and stories from the studio."}</p></div>
        <a href="https://www.youtube.com/@DevBawky" target="_blank" rel="noopener noreferrer" className="cw-button cw-button-cream">YOUTUBE<ArrowUpRight size={21}/></a>
      </section>
      <div className="cw-events-back"><Link href="/main" className="cw-text-link"><ArrowLeft size={18}/>{ko ? "메인으로 돌아가기" : "BACK TO THE COOP"}</Link></div>
    </div>
  );
}
