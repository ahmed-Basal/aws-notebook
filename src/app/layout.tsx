import type { Metadata, Viewport } from "next";
import {
  Cairo,
  IBM_Plex_Sans_Arabic,
  Marhey,
  Patrick_Hand,
} from "next/font/google";
import "./globals.css";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
  preload: true,
});

const marhey = Marhey({
  subsets: ["arabic", "latin"],
  weight: ["600", "700"],
  variable: "--font-marhey",
  display: "swap",
  preload: true,
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-cairo",
  display: "swap",
  preload: false,
});

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-patrick",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#141923" },
  ],
};

export const metadata: Metadata = {
  title: "كشكول AWS & Cloud Foundations — ملخص تفاعلي",
  description:
    "كشكول مذاكرة ديجيتال تفاعلي بستايل GoodNotes و Excalidraw لملخص أساسيات الـ Cloud و AWS (23 ورقة في 8 فصول) مع قاموس المصطلحات، خرائط ذهنية تفاعلية، مقارنات عملية، واختبارات MCQ + Interview.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmArabic.variable} ${cairo.variable} ${marhey.variable} ${patrickHand.variable}`}
    >
      <body className="antialiased min-h-screen overflow-x-hidden selection:bg-amber-200/80 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
