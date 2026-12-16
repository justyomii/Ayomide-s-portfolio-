import Link from "next/link";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <Link
          prefetch={false}
          className="wordmark"
          href="/"
          aria-label="Ayomide — home"
        >
          ayomide<span aria-hidden="true">.</span>
        </Link>
        <p>Nigeria. Remote. In your corner.</p>
        <Link prefetch={false} className="text-link" href="#main-content">
          Back to top <span aria-hidden="true">↑</span>
        </Link>
      </div>
      <div className="wrap footer-bottom">
        <p>{site.copyright}</p>
        <p>Virtual Personal Assistant · Operations & Community Support</p>
      </div>
    </footer>
  );
}
