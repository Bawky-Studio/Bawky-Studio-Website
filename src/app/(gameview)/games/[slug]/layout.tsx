import "../../../globals.css";
import { themeScript } from "@/lib/theme";
import { bodyFont } from "../../../fonts";

export const metadata = { title: "BETDOWN: QUICKDRAW | CHICKEN WIND" };

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={bodyFont.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="game-view">{children}</body>
    </html>
  );
}
