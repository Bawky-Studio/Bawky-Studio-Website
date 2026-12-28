import { redirect } from "@/i18n/navigation";

/** LOADED is the only game so far, so the list goes straight to it. */
export default async function GamesPage({ params }: { params: Promise<{ locale: string }> }) {
  redirect({ href: "/games/loaded", locale: (await params).locale });
}
