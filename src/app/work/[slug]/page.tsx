import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "@/lib/content";
import { selectedProjects } from "@/lib/portfolio-work";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { ProjectMark, ToolMark } from "@/components/portfolio/ProjectMark";
import { PortfolioFrame } from "@/components/portfolio/PortfolioFrame";
import { getSiteUrl } from "@/lib/site-metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return selectedProjects.map((item) => ({ slug: item.id }));
}
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = selectedProjects.find((item) => item.id === slug);
  if (!project) notFound();
  const canonical = `${getSiteUrl()}/work/${slug}`;
  const image = {
    url: `${canonical}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: `${project.title} — ${project.role}`,
  };
  return {
    title: `${project.title} — Case study`,
    description: project.summary,
    alternates: { canonical },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      url: canonical,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case study`,
      description: project.summary,
      images: [image],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = selectedProjects.findIndex((item) => item.id === slug);
  if (index === -1) notFound();
  const project = selectedProjects[index];
  const next = selectedProjects[(index + 1) % selectedProjects.length];
  return (
    <PortfolioFrame>
      <article className="case-study">
        <Link prefetch={false} className="text-link case-back" href="/#work">
          <span aria-hidden="true">←</span> Selected work
        </Link>
        <header className="case-header">
          <p className="eyebrow">
            {project.role} · {project.tags.join(" / ")}
          </p>
          <div className="case-title-line">
            <ProjectMark id={project.id} />
            <h1>{project.title}</h1>
          </div>
          <p className="case-lead">{project.summary}</p>
        </header>
        <dl className="case-facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Ownership</dt>
            <dd>{project.owned}</dd>
          </div>
          <div>
            <dt>What changed</dt>
            <dd>{project.changed}</dd>
          </div>
        </dl>
        <ProjectVisual id={project.id} />
        <section className="case-ownership" aria-labelledby="ownership">
          <h2 id="ownership">What I owned</h2>
          <ul>
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="scope-note">
            Based on Ayomide’s account of the engagement. Client artifacts and
            measured outcome data are not published here.
          </p>
        </section>
        <div className="case-body">
          <div className="case-content">
            <section aria-labelledby="context">
              <h2 id="context">The context</h2>
              <p>{project.caseStudy.overview}</p>
            </section>
            <section aria-labelledby="approach">
              <h2 id="approach">How the work was organised</h2>
              <ul>
                {project.caseStudy.approach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            {slug === "phoenix" ? (
              <section aria-labelledby="roles">
                <h2 id="roles">Beyond the role titles</h2>
                <p>
                  Known in the community as Kardeeah, I held the titles Watcher,
                  Keeper and Social Media Manager. Across those roles, my work
                  covered moderation, community updates and incident
                  documentation. The responsibilities are described together
                  here; the boundaries of each internal title are not documented
                  in this portfolio.
                </p>
              </section>
            ) : null}
            <section aria-labelledby="handover">
              <h2 id="handover">The handover</h2>
              <p>{project.changed}</p>
              <p className="scope-note">
                This is a description of the work, not a quantified performance
                claim.
              </p>
            </section>
          </div>
          <aside className="case-sidebar">
            <div>
              <h2>Tools used</h2>
              <ul>
                {project.caseStudy.tools.map((tool) => (
                  <li key={tool}>
                    <ToolMark name={tool} />
                  </li>
                ))}
              </ul>
            </div>
            {project.links ? (
              <div>
                <h2>Public project links</h2>
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            ) : null}
          </aside>
        </div>
        <nav className="case-next" aria-label="More work">
          <Link
            prefetch={false}
            className="text-link"
            href={`/work/${next.id}`}
          >
            Next: {next.title} <span aria-hidden="true">↗</span>
          </Link>
          <Link prefetch={false} className="text-link" href="/contact">
            Contact Ayomide <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </article>
    </PortfolioFrame>
  );
}
