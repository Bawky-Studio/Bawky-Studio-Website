import Link from "next/link";

/**
 * For addresses outside /ko, /en and /ja, such as a missing file. Pages inside them use [locale]/not-found.tsx.
 * Styled inline because the site's CSS is not loaded out here.
 */
export default function NotFound() {
  return (
    <html lang="ko">
      <body style={{ margin: 0, padding: 48, minHeight: "100vh", boxSizing: "border-box", background: "#ffd34e", color: "#1f1d1a", fontFamily: '"Malgun Gothic", sans-serif' }}>
        <title>404 | CHICKEN WIND</title>
        <h1>없는 페이지입니다</h1>
        <Link href="/ko/main" style={{ color: "inherit" }}>CHICKEN WIND 홈</Link>
      </body>
    </html>
  );
}
