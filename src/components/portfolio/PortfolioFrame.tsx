import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { IdentityRail } from "./IdentityRail";
import { site } from "@/lib/content";

export function PortfolioFrame({
  children,
  home = false,
}: {
  children: React.ReactNode;
  home?: boolean;
}) {
  return (
    <div className="index-shell">
      <div className="portfolio-tools">
        <ThemeToggle />
      </div>
      <IdentityRail home={home} />
      <div className="index-main">
        {children}
        <footer id="contact" className="index-footer" tabIndex={-1}>
          <p>Have a role or project in mind?</p>
          <Link href="/contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
          <a href={`mailto:${site.email}`}>
            Email <span aria-hidden="true">↗</span>
          </a>
          <a href={site.calendly} target="_blank" rel="noopener noreferrer">
            Book a call <span aria-hidden="true">↗</span>
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </footer>
      </div>
    </div>
  );
}
