import "../../../globals.css";
import { bodyFont } from "../../../fonts";

export const metadata = { title: "BETDOWN: QUICKDRAW | CHICKEN WIND" };

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={bodyFont.variable}>
      <body className="game-view">{children}</body>
    </html>
  );
}
