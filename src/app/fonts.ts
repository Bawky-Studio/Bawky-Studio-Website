import { IBM_Plex_Sans_KR } from "next/font/google";

/** Body text. Headings use KOTRA HOPE, declared in globals.css. */
export const bodyFont = IBM_Plex_Sans_KR({
  weight: ["400", "600"],
  preload: false,
  variable: "--font-body",
});
