import type { Metadata } from "next";

export const SITE_URL = "https://www.bawkystudio.com";

/** Title, description and link preview for one page. */
export function pageMeta(name: string, description: string, image = "/images/og.jpg"): Metadata {
  const title = `${name} | CHICKEN WIND`;
  return {
    title,
    description,
    openGraph: { title, description, siteName: "CHICKEN WIND", type: "website", images: [image] },
  };
}
