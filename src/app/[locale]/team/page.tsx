import { redirect } from "@/i18n/navigation";

export default async function TeamPage({ params }: { params: Promise<{ locale: string }> }) {
  redirect({ href: "/about", locale: (await params).locale });
}
