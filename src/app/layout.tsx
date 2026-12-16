import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { StructuredData } from "@/components/StructuredData";
import { createSiteMetadata } from "@/lib/site-metadata";
import { anniversaryBootScript, anniversaryBootStyles } from "@/lib/anniversary-window";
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
  display: "swap",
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
  display: "swap",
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
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: anniversaryBootStyles }} />
        <script dangerouslySetInnerHTML={{ __html: anniversaryBootScript }} />
        <StructuredData />
      </head>
      <body className="min-h-screen font-sans quiet-site">
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
        </ThemeProvider>
        {process.env.VERCEL_ENV === "production" ? <Analytics /> : null}
      </body>
    </html>
  );
}
