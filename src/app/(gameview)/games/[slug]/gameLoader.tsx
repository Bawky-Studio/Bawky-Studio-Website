"use client";

import { useEffect, useState } from "react";

type Status = "loading" | "ready" | "missing";

export default function GameLoader({ slug, unavailable }: { slug: string; unavailable: React.ReactNode }) {
  const [status, setStatus] = useState<Status>("loading");
  const src = `/webgl/${slug}/index.html`;

  useEffect(() => {
    fetch(src, { method: "HEAD" })
      .then((res) => setStatus(res.ok ? "ready" : "missing"))
      .catch(() => setStatus("missing"));
  }, [src]);

  if (status === "loading") return null;
  if (status === "missing") return unavailable;
  return <iframe src={src} title={slug} className="game-frame" allowFullScreen />;
}
