import Image from "next/image";

/** One horizontal rail shared by the homepage and game catalogue. */
export function GameShowcase() {
  return (
    <div className="cw-games-rail" role="list" aria-label="CHICKEN WIND games">
      <article className="cw-showcase" role="listitem" aria-label="LOADED" data-cw-reveal>
        <div className="cw-showcase-art">
          <Image
            src="/images/loaded.png"
            alt="LOADED — a red-haired gunslinger facing a Western town at sunset"
            width={1920}
            height={1080}
            sizes="(max-width: 700px) 88vw, (max-width: 1100px) 78vw, 840px"
          />
        </div>
        <div className="cw-showcase-caption">
          <h3>LOADED</h3>
          <span className="cw-showcase-mark" aria-hidden="true">✳</span>
        </div>
      </article>
    </div>
  );
}
