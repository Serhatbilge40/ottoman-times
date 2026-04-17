import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased min-h-screen`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
