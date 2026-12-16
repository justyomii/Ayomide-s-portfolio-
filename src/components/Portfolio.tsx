import Image from "next/image";
import Link from "next/link";
import { certifications, site } from "@/lib/content";
import { experience, selectedProjects } from "@/lib/portfolio-work";
import { SampleWorkflow } from "@/components/portfolio/SampleWorkflow";

export function Portfolio() {
  const [featured, ...secondary] = selectedProjects;
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-name">{site.name}</p>
          <h1 id="hero-title">
            Virtual assistant for founders and <em>small teams.</em>
          </h1>
          <p className="hero-intro">
            I manage inboxes, calendars, travel and daily follow-ups so
            priorities don’t get buried.
          </p>
          <div className="hero-actions">
            <Link
              prefetch={false}
              className="button button-primary"
              href="#work"
            >
              See my work <span aria-hidden="true">↓</span>
            </Link>
            <a className="button button-outline" href={site.resumeUrl} download>
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="availability-note">
            Based in Nigeria · WAT (UTC+1)
            <br />
            Working hours agreed for each engagement.
          </p>
        </div>
        <figure className="hero-portrait">
          <div className="portrait-frame">
            <Image
              src="/images/ayomide-yellow-portrait.webp"
              alt="Ephrathah Adeyi Ayomide wearing glasses and a yellow shirt"
              fill
              priority
              sizes="(max-width: 600px) 280px, (max-width: 900px) 320px, 360px"
              quality={85}
            />
          </div>
          <figcaption>Support that runs quietly.</figcaption>
        </figure>
      </section>

      <section
        id="work"
        className="work-section wrap section-block"
        aria-labelledby="work-title"
        tabIndex={-1}
      >
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <p>Operations, content and community coordination.</p>
        </div>
        <article className="featured-project">
          <div className="project-overview">
            <p className="eyebrow">Featured engagement · {featured.role}</p>
            <h3>{featured.title}</h3>
            <p className="project-summary">{featured.summary}</p>
            <Link
              prefetch={false}
              className="text-link"
              href={`/work/${featured.id}`}
            >
              Read the operations case <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="project-scope">
            <div>
              <p className="small-label">What I owned</p>
              <p>{featured.owned}</p>
            </div>
            <div>
              <p className="small-label">What changed</p>
              <p>{featured.changed}</p>
            </div>
            <p className="scope-note">
              Scope described by Ayomide. Client records are not published.
            </p>
          </div>
        </article>
        <div className="secondary-projects">
          {secondary.map((project) => (
            <article className="project-card" key={project.id}>
              <p className="eyebrow">{project.role}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <p className="project-deliverable">
                <span className="small-label">Deliverable</span>
                {project.deliverables[0]}
              </p>
              <Link
                prefetch={false}
                className="text-link"
                href={`/work/${project.id}`}
              >
                Read {project.title} case <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="experience-section wrap section-block"
        aria-labelledby="experience-title"
        tabIndex={-1}
      >
        <div className="section-heading">
          <h2 id="experience-title">Experience & credentials</h2>
        </div>
        <div className="experience-layout">
          <div className="experience-person">
            <div className="about-photo">
              <Image
                src="/images/ayomide-smiling.webp"
                alt="Ayomide smiling in a yellow shirt"
                fill
                sizes="(max-width: 600px) 180px, 240px"
              />
            </div>
            <p>
              I’m a virtual assistant based in Nigeria, with experience in
              day-to-day operations, content coordination and community support.
            </p>
            <a
              className="text-link"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              View LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div>
            <ol className="experience-list">
              {experience.map((item) => (
                <li key={item.company}>
                  <div className="experience-row">
                    <h3>{item.company}</h3>
                    <p className="experience-period">{item.period}</p>
                  </div>
                  <p className="experience-role">{item.role}</p>
                  <p className="experience-detail">{item.detail}</p>
                </li>
              ))}
            </ol>
            <div
              className="credentials"
              aria-label="Training and certification"
            >
              {certifications.items.map((item) => (
                <div key={item.title}>
                  <p className="small-label">{item.issuer}</p>
                  <h3>{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="expertise"
        className="ownership-section wrap section-block"
        aria-labelledby="ownership-title"
        tabIndex={-1}
      >
        <div className="section-heading">
          <h2 id="ownership-title">What I can own</h2>
          <p>A clear scope, a running task log and a useful handover.</p>
        </div>
        <div className="ownership-grid">
          <div>
            <h3>Inbox & scheduling</h3>
            <p>
              Sort priorities, draft replies, coordinate calendars and keep
              follow-ups visible.
            </p>
          </div>
          <div>
            <h3>Travel & daily operations</h3>
            <p>
              Research options, organise itineraries, track bookings and
              document the details.
            </p>
          </div>
          <div>
            <h3>Content & community</h3>
            <p>
              Maintain a content calendar, coordinate updates and keep
              conversations moving.
            </p>
          </div>
        </div>
        <SampleWorkflow />
      </section>

      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-title"
        tabIndex={-1}
      >
        <div className="wrap contact-inner">
          <div>
            <p className="eyebrow">For roles, projects and ongoing support</p>
            <h2 id="contact-title">Let’s work together.</h2>
            <p>Send the role or the work you need help with.</p>
          </div>
          <div className="contact-links">
            <a className="contact-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a
              className="button button-light"
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a 15-minute call <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
