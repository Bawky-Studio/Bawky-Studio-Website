import "../globals.css";
import "../devlog.css";
import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import { bodyFont, bodyFontJa, handFontJa } from "../fonts";
import { Navbar } from "../../../components/Navbar";
import { Footer } from "../../../components/Footer";

type LocaleParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    openGraph: { title, description, siteName: "CHICKEN WIND", locale, type: "website", images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
    // Browsers keep a tab icon by its address, so rename the file when the picture changes.
    icons: { icon: { url: "/images/icon-wind.png", type: "image/png", sizes: "192x192" }, apple: "/images/apple-icon-wind.png" },
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  return (
    <html lang={locale} className={`${bodyFont.variable} ${bodyFontJa.variable} ${handFontJa.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <NextIntlClientProvider locale={locale} messages={await getMessages()}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
