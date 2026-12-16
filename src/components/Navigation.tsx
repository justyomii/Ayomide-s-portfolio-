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
          {navLinks
            .filter((link) => link.href !== "#contact")
            .map((link) => (
              <Link prefetch={false} key={link.href} href={`/${link.href}`}>
                {link.label === "Packages" ? "Work together" : link.label}
              </Link>
            ))}
        </div>
        <div className="header-actions">
          <Link
            prefetch={false}
            className="cv-link"
            href={site.resumeUrl}
            download
          >
            CV <span aria-hidden="true">↓</span>
          </Link>
          <Link prefetch={false} className="header-contact" href="/#contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </Link>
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
        <Link
          prefetch={false}
          href={site.resumeUrl}
          download
          onClick={() => setOpen(false)}
        >
          Download CV <span aria-hidden="true">↓</span>
        </Link>
      </nav>
    </header>
  );
}
