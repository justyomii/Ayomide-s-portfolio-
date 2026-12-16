"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { navLinks, site } from "@/lib/content";

export function Navigation() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setOpen(false);
      }}
    >
      <nav className="wrap header-inner" aria-label="Main navigation">
        <Link
          prefetch={false}
          className="wordmark"
          href="/"
          aria-label="Ayomide — home"
        >
          ayomide<span aria-hidden="true">.</span>
        </Link>
        <div className="desktop-nav">
          {navLinks.map((link) => (
            <Link prefetch={false} key={link.href} href={`/${link.href}`}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="header-actions">
          <a className="cv-link" href={site.resumeUrl} download>
            <span className="cv-long">Download </span>CV{" "}
            <span aria-hidden="true">↓</span>
          </a>
          <a
            className="header-book"
            href={site.calendly}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a call <span aria-hidden="true">↗</span>
          </a>
          <button
            ref={buttonRef}
            className="menu-button"
            type="button"
            aria-controls="mobile-nav"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close −" : "Menu +"}
          </button>
        </div>
      </nav>
      <nav
        id="mobile-nav"
        className="mobile-nav wrap"
        hidden={!open}
        aria-label="Mobile navigation"
      >
        {navLinks.map((link) => (
          <Link
            prefetch={false}
            key={link.href}
            href={`/${link.href}`}
            onClick={() => setOpen(false)}
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
        <a
          href={site.calendly}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          Book a call <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
