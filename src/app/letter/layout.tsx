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

export const metadata: Metadata = {
  title: { absolute: "A letter for you" },
  description: "A quiet letter.",
  robots: { index: false, follow: false },
};

export default function LetterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={lora.variable}>{children}</div>;
}
