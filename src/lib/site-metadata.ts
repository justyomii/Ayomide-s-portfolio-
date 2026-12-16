import type { Metadata } from "next";
import { site } from "@/lib/content";

export function getSiteUrl() {
  return site.portfolioUrl;
}

const title = `${site.name} | ${site.title}`;
const description =
  "Executive virtual assistant for founders. Inbox, calendar, travel, and operations handled with care. Based in Nigeria, remote, available for remote engagements.";

export function createSiteMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const indexable =
    process.env.VERCEL_ENV !== "preview" &&
    process.env.NODE_ENV === "production";
  const socialImage = {
    url: `${siteUrl}/opengraph-image?v=work-index-20261216`,
    width: 1200,
    height: 630,
    alt: `${site.name} — Virtual assistant. Selected work: Paladin's Hub, KD Essence and Phoenix.`,
  };

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${site.shortName} Adeyi`,
    },
    description,
    applicationName: site.name,
    category: "business",
    keywords: [
      "virtual personal assistant",
      "executive assistant Nigeria",
      "remote administrative assistant",
      "operations support",
      "travel coordination",
      "inbox management",
      "ALX virtual assistant",
    ],
    authors: [{ name: site.name, url: siteUrl }],
    creator: site.name,
    publisher: site.name,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    alternates: {
      canonical: siteUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: site.name,
      images: [socialImage],
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      images: [socialImage],
      title,
      description,
    },
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      apple: [{ url: "/apple-icon", sizes: "180x180" }],
    },
  };
}
