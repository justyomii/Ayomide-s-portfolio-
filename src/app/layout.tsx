import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { StructuredData } from "@/components/StructuredData";
import { createSiteMetadata } from "@/lib/site-metadata";
import "./globals.css";
import "./portfolio.css";

const plusJakarta = localFont({
  src: [
    {
      path: "./fonts/PlusJakartaSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/PlusJakartaSans-Bold.woff2",
      weight: "600 800",
      style: "normal",
    },
  ],
  variable: "--font-plus-jakarta",
  display: "optional",
  preload: true,
});
const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  fallback: ["Georgia"],
  adjustFontFallback: "Times New Roman",
  display: "optional",
  preload: true,
});

export const metadata: Metadata = createSiteMetadata();

export const viewport: Viewport = { themeColor: "#f8f5ef" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <StructuredData />
      </head>
      <body className="min-h-screen font-sans quiet-site">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        {process.env.VERCEL_ENV === "production" ? <Analytics /> : null}
      </body>
    </html>
  );
}
