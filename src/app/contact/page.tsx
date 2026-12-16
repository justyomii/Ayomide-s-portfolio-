import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { PortfolioFrame } from "@/components/portfolio/PortfolioFrame";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { site } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-metadata";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Work with Ayomide",
  description:
    "Get in touch about virtual assistance, operations and community support.",
  alternates: { canonical: `${getSiteUrl()}/contact` },
};
export default function ContactPage() {
  const canSend = Boolean(
    (
      process.env.EMAILJS_SERVICE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
    )?.trim() &&
    (
      process.env.EMAILJS_TEMPLATE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    )?.trim() &&
    (
      process.env.EMAILJS_PUBLIC_KEY ||
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    )?.trim(),
  );
  return (
    <PortfolioFrame>
      <section className="contact-page" aria-labelledby="contact-title">
        <Link className="case-back" href="/">
          ← Selected work
        </Link>
        <p className="contact-eyebrow">A little more room in your day</p>
        <h1 id="contact-title">
          Let’s make the
          <br />
          <em>day-to-day easier.</em>
        </h1>
        <p className="contact-lead">
          Tell me what’s taking up your time, and where an extra pair of hands
          would help.
        </p>
        <div className="contact-options">
          <a href={site.calendly} target="_blank" rel="noopener noreferrer">
            <CalendarDays size={22} aria-hidden="true" />
            <span>
              <strong>Book a conversation</strong>
              <span>Pick a time that works for you</span>
            </span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a href={`mailto:${site.email}`}>
            <Mail size={22} aria-hidden="true" />
            <span>
              <strong>Email me directly</strong>
              <span>{site.email}</span>
            </span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
        <ContactForm delivery={canSend ? "server" : "email"} />
        <p className="contact-expectation">
          Based in Nigeria, working remotely. Availability, scope and working
          hours are agreed together before we begin.
        </p>
      </section>
    </PortfolioFrame>
  );
}
