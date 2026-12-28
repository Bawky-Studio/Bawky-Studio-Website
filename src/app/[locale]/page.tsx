import { redirect } from "@/i18n/navigation";

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  redirect({ href: "/main", locale: (await params).locale });
}
