import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";

export function IdentityRail({ home = false }: { home?: boolean }) {
  const Name = home ? "h1" : "h2";
  return (
    <aside className="identity-rail" aria-label="About Ayomide">
      <div className="identity-top">
        <div className="identity-portrait">
          <div className="identity-photo">
            <Image
              src="/images/ayomide-yellow-portrait.webp"
              alt="Ayomide wearing glasses and a yellow shirt"
              fill
              priority
              sizes="(max-width: 700px) 104px, (max-width: 1023px) 116px, 180px"
              quality={85}
            />
          </div>
        </div>
        <Name className="identity-name" tabIndex={-1}>
          {home ? (
            site.name
          ) : (
            <Link
              prefetch={false}
              href="/"
              aria-label="Ayomide — portfolio home"
            >
              {site.name}
            </Link>
          )}
        </Name>
      </div>
      <p className="identity-role">
        Virtual assistant
        <br className="desktop-break" /> for founders & small teams
      </p>
      <p className="identity-intro">
        Inboxes, calendars, travel and daily follow-ups, so priorities don’t get
        buried.
      </p>
      <p className="identity-location">Nigeria · WAT (UTC+1)</p>
      <nav className="identity-links" aria-label="CV and contact">
        <a className="rail-cv" href={site.resumeUrl} download>
          Download CV <span aria-hidden="true">↓</span>
        </a>
        <a href={`mailto:${site.email}`}>
          Email Ayomide <span aria-hidden="true">↗</span>
        </a>
      </nav>
      <Link className="rail-contact" href="/contact">
        Work with me <span aria-hidden="true">↗</span>
      </Link>
      <p className="identity-note">Working hours agreed per engagement.</p>
    </aside>
  );
}
