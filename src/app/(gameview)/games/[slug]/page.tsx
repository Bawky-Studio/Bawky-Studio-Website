"use client";

import { use, useEffect } from "react";
import { notFound, useRouter } from "next/navigation";
import Link from "next/link";
import GameLoader from "./gameLoader";

export default function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && window.confirm("게임을 종료하고 메인으로 돌아가시겠습니까?")) router.push("/ko/main");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);

  if (slug !== "quickdraw") notFound();

  return (
    <main>
      <GameLoader
        slug={slug}
        unavailable={
          <div className="page">
            <h1 className="page-title">BETDOWN: QUICKDRAW</h1>
            <p className="page-lead">지금은 이 게임을 플레이할 수 없습니다.</p>
            <Link href="/ko/main">CHICKEN WIND 홈</Link>
          </div>
        }
      />
    </main>
  );
}
