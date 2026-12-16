import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="site-footer wrap">
      <p>{site.copyright}</p>
      <a className="text-link" href="#main-content">
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </footer>
  );
}
