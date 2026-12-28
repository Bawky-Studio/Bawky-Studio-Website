import "../globals.css";
import "../devlog.css";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { bodyFont } from "../fonts";
import { Navbar } from "../../../components/Navbar";
import { Footer } from "../../../components/Footer";

type LocaleParams = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t("title");
  const description = t("description");
  return {
    metadataBase: new URL("https://www.bawkystudio.com"),
    title,
    description,
    openGraph: { title, description, siteName: "CHICKEN WIND", locale, type: "website", images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/images/chicken-wind-mark.png", apple: "/images/chicken-wind-mark.png" },
  };
}

export default async function LocaleLayout({ children, params }: LocaleParams & { children: React.ReactNode }) {
  const { locale } = await params;

  let messages;
  try {
    messages = (await import(`../../locales/${locale}.json`)).default;
  } catch {
    notFound();
  }

  return (
    <html lang={locale} className={bodyFont.variable}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
