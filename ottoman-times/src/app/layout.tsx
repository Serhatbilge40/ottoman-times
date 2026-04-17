import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { cookies } from "next/headers";
import { ThemeProvider } from "@/components/ThemeProvider";
import { I18nProvider } from "@/lib/i18n/context";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "@/lib/i18n/config";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Ottoman Times | Nachrichten & Analysen",
    template: "%s | Ottoman Times",
  },
  description:
    "Ottoman Times - Ihre Quelle für Nachrichten, Analysen und Berichte mit Fokus auf Politik, Wirtschaft, Kultur und Geschichte.",
  keywords: [
    "Nachrichten",
    "News",
    "Politik",
    "Wirtschaft",
    "Kultur",
    "Geschichte",
    "Ottoman Times",
  ],
  authors: [{ name: "Ottoman Times" }],
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Ottoman Times",
    title: "Ottoman Times | Nachrichten & Analysen",
    description:
      "Ihre Quelle für Nachrichten, Analysen und Berichte mit Fokus auf Politik, Wirtschaft, Kultur und Geschichte.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ottoman Times",
    description: "Nachrichten & Analysen",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased min-h-screen`}
      >
        <ThemeProvider>
          <I18nProvider initialLocale={locale}>
            {children}
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
