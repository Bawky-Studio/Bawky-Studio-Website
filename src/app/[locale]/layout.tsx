import "../globals.css";
import { Navbar } from "../../../components/Navbar";
import { Footer } from "../../../components/Footer";
import { PageMotion } from "../../../components/PageMotion";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";

export const metadata ={
  title: "CHICKEN WIND — Small team. Big gust.",
  icons:{
    icon: "/chicken-wind.svg"
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  let messages;
  try {
    messages = (await import(`../../locales/${locale}.json`)).default;
  } catch {
    notFound();
  }

  return (
    <html lang={locale}>
      <body className="cw-body">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          <main className="cw-main">{children}</main>
          <PageMotion />
          <Footer />

        </NextIntlClientProvider>
      </body>
    </html>
  );
}
