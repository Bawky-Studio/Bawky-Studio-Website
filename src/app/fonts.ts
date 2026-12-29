import { IBM_Plex_Sans_JP, IBM_Plex_Sans_KR, Yusei_Magic } from "next/font/google";

/** Body text. Headings use KOTRA HOPE, declared in globals.css. */
export const bodyFont = IBM_Plex_Sans_KR({
  weight: ["400", "600"],
  preload: false,
  variable: "--font-body",
});

/** KOTRA HOPE and the Korean body font have no kanji, so Japanese text has its own pair. */
export const bodyFontJa = IBM_Plex_Sans_JP({
  weight: ["400", "600"],
  preload: false,
  variable: "--font-body-ja",
});
export const handFontJa = Yusei_Magic({
  weight: "400",
  preload: false,
  variable: "--font-hand-ja",
});
