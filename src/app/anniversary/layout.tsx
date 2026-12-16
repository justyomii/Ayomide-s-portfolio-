import type { Metadata } from "next";
import localFont from "next/font/local";
import "../personal-pages.css";

const lora = localFont({
  src: [
    { path: "../../../public/fonts/Lora.woff", style: "normal" },
    { path: "../../../public/fonts/Lora-Italic.woff", style: "italic" },
  ],
  variable: "--font-lora",
  display: "swap",
});

const cinzel = localFont({
  src: "../fonts/Cinzel.woff2",
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Kayomi" },
  description: "Kachi × Yomi.",
  robots: { index: false, follow: false },
};

export default function AnniversaryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${lora.variable} ${cinzel.variable}`}>{children}</div>
  );
}
