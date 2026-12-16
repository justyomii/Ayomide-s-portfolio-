import Link from "next/link";
import Image from "next/image";
import { ProjectMark } from "@/components/portfolio/ProjectMark";
import { certifications } from "@/lib/content";
import { experience, selectedProjects } from "@/lib/portfolio-work";
import { SampleWorkflow } from "@/components/portfolio/SampleWorkflow";
import { AnniversaryIntro } from "@/components/portfolio/AnniversaryIntro";
import { PortfolioFrame } from "@/components/portfolio/PortfolioFrame";

export function Portfolio() {
  return (
    <>
      <AnniversaryIntro />
      <PortfolioFrame home>
        <section
          id="work"
          className="work-index"
          aria-labelledby="work-title"
          tabIndex={-1}
        >
          <div className="index-heading">
            <h2 id="work-title">Selected work</h2>
            <span className="index-count" aria-label="Three engagements">
              01 — 03
            </span>
          </div>
          <ol className="work-rows">
            {selectedProjects.map((project) => (
              <li key={project.id}>
                <Link
                  prefetch={false}
                  className="work-row"
                  href={`/work/${project.id}`}
                >
                  <span className="work-number" aria-hidden="true">
                    <ProjectMark id={project.id} />
                  </span>
                  <div className="work-identity">
                    <h3>{project.title}</h3>
                    <p className="work-role">{project.role}</p>
                  </div>
                  <p className="work-outcome">{project.indexOutcome}</p>
                  <span className="work-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
        <SampleWorkflow />
        <section
          id="experience"
          className="index-experience"
          aria-labelledby="experience-title"
          tabIndex={-1}
        >
          <div className="index-heading">
            <h2 id="experience-title">Experience</h2>
          </div>
          <ol className="slim-timeline">
            {experience.map((item) => (
              <li key={item.company}>
                <h3 className="company-name">
                  {item.company === "Gloam" && (
                    <span className="gloam-logo">
                      <Image
                        className="logo-light"
                        src="/brands/gloam.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                      <Image
                        className="logo-dark"
                        src="/brands/gloam-white.svg"
                        alt=""
                        width={24}
                        height={24}
                      />
                    </span>
                  )}
                  {item.company}
                </h3>
                <p>
                  {item.role}
                  {item.company === "Gloam" ? (
                    <span className="timeline-detail">
                      Contract · Nigeria · Previous role
                    </span>
                  ) : null}
                </p>
                <span className="timeline-period">{item.period}</span>
              </li>
            ))}
          </ol>
          <div className="credential-lines" aria-label="Credentials">
            {certifications.items.map((item) => (
              <p key={item.title}>
                <span>{item.issuer}</span>
                {item.title}
              </p>
            ))}
          </div>
        </section>
      </PortfolioFrame>
    </>
  );
}
