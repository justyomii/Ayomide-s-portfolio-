import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site, work, type CaseStudy } from "@/lib/content";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";

export const dynamicParams = false;
export function generateStaticParams() {
  return work.items.map((item) => ({ slug: item.id }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = work.items.find((item) => item.id === slug);
  if (!project) notFound();
  return {
    title: `${project.title} — Case study`,
    description: project.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.summary,
      url: `/work/${slug}`,
      images: [
        {
          url: `/work/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case study`,
      description: project.summary,
      images: [`/work/${slug}/opengraph-image`],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = work.items.findIndex((item) => item.id === slug);
  if (index === -1) notFound();
  const project: CaseStudy = work.items[index];
  const next = work.items[(index + 1) % work.items.length];
  return (
    <article className="case-study wrap">
      <Link prefetch={false} className="text-link case-back" href="/#work">
        <span aria-hidden="true">←</span> Back to selected work
      </Link>
      <p className="eyebrow case-eyebrow">
        Case study 0{index + 1} / {project.role}
      </p>
      <h1>{project.title}</h1>
      <p className="case-lead">{project.summary}</p>
      <div className="case-meta">
        <span>{project.tags.join(" · ")}</span>
        <span>By {site.name}</span>
        {slug === "phoenix" ? <span>Community alias: Kardeeah</span> : null}
      </div>
      <div className="case-visual">
        <ProjectVisual id={project.id} title={project.title} />
      </div>
      <div className="case-body">
        <aside className="case-sidebar">
          <div>
            <h2>Tools used</h2>
            <ul>
              {project.caseStudy.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          {project.links ? (
            <div className="case-links">
              <h2>Explore the project</h2>
              {project.links.map((link) => (
                <Link prefetch={false}
                  href={link.href}
                  key={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          ) : null}
        </aside>
        <div className="case-content">
          <section aria-labelledby="overview">
            <p className="eyebrow case-eyebrow">The context</p>
            <h2 id="overview">Overview</h2>
            <p>{project.caseStudy.overview}</p>
          </section>
          <section aria-labelledby="challenge">
            <p className="eyebrow case-eyebrow">01 / The challenge</p>
            <h2 id="challenge">What needed attention.</h2>
            <p>{project.caseStudy.challenge}</p>
          </section>
          <section aria-labelledby="approach">
            <p className="eyebrow case-eyebrow">02 / The approach</p>
            <h2 id="approach">How I moved it forward.</h2>
            <ul>
              {project.caseStudy.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="results">
            <p className="eyebrow case-eyebrow">03 / The results</p>
            <h2 id="results">The difference it made.</h2>
            <ul>
              {project.caseStudy.results.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <dl className="project-metrics">
              {project.metrics?.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.value}</dt>
                  <dd>{metric.label}</dd>
                </div>
              ))}
            </dl>
          </section>
          <Link prefetch={false}
            className="button button-primary"
            href={site.calendly}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a 15-min call <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="case-next">
        <div>
          <p className="eyebrow">Next case study</p>
          <h2>
            <Link prefetch={false} href={`/work/${next.id}`}>
              {next.title} <span aria-hidden="true">↗</span>
            </Link>
          </h2>
        </div>
        <Link prefetch={false} className="text-link" href="/#contact">
          Let’s work together <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
