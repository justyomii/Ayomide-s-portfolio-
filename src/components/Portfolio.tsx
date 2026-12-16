import Image from "next/image";
import {
  about,
  availability,
  certifications,
  expertise,
  faq,
  hero,
  packages,
  process,
  site,
  testimonials,
  work,
} from "@/lib/content";
import { ContactForm } from "./portfolio/ContactForm";
import { ProjectVisual } from "./portfolio/ProjectVisual";

export function Arrow() {
  return (
    <span aria-hidden="true" className="arrow">
      ↗
    </span>
  );
}

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <p className="eyebrow section-index">
      <span>{number}</span>
      {children}
    </p>
  );
}

export function Portfolio() {
  return (
    <div className="portfolio">
      <section className="hero-section wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="little-star" aria-hidden="true">
              ✳
            </span>{" "}
            Your right hand, remotely.
          </p>
          <h1 id="hero-title">
            Support that
            <br />
            runs <em>quietly.</em>
          </h1>
          <p className="hero-name">{hero.name}</p>
          <p className="hero-role">{hero.role}</p>
          <p className="hero-intro">{hero.tagline}</p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a 15-min call <Arrow />
            </a>
            <a className="text-link" href="#work">
              See selected work <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <figure className="hero-portrait">
          <div className="portrait-frame">
            <Image
              src="/images/ayomide-yellow-portrait.webp"
              alt="Ephrathah Adeyi Ayomide wearing glasses and a yellow shirt"
              fill
              priority
              sizes="(max-width: 600px) 42vw, (max-width: 900px) 36vw, 420px"
              quality={85}
            />
            <span className="portrait-corner" aria-hidden="true">
              EA.
            </span>
          </div>
          <figcaption>
            <span>Based in Nigeria</span>
            <span>
              Working everywhere <Arrow />
            </span>
          </figcaption>
        </figure>
        <div className="hero-bottom">
          <p className="availability">
            <span className="status-dot" />
            {availability.label}
            <span className="availability-detail">
              European mornings · 1–2 slots open
            </span>
          </p>
          <p className="hero-note">
            A little less on your plate.
            <br />
            <em>A lot more room to focus.</em>
          </p>
        </div>
      </section>
      <div className="proof-strip">
        <dl className="wrap proof-inner">
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <section
        id="work"
        className="work-section wrap section-space"
        aria-labelledby="work-title"
      >
        <SectionLabel number="01">Selected work</SectionLabel>
        <div className="section-heading">
          <h2 id="work-title">
            Behind the scenes.
            <br />
            <em>In the details.</em>
          </h2>
          <p>{work.lead}</p>
        </div>
        <div className="project-grid">
          {work.items.map((project, index) => (
            <article className={`project project-${index}`} key={project.id}>
              <a className="project-art-link" href={`/work/${project.id}`}>
                <ProjectVisual id={project.id} title={project.title} />
              </a>
              <div className="project-copy">
                <p className="eyebrow project-category">
                  <span>0{index + 1}</span>
                  {project.role}
                </p>
                <h3>
                  <a href={`/work/${project.id}`}>
                    {project.title}
                    <Arrow />
                  </a>
                </h3>
                <p className="project-summary">{project.summary}</p>
                <dl className="project-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.value}</dt>
                      <dd>{metric.label}</dd>
                    </div>
                  ))}
                </dl>
                <div className="project-foot">
                  <span>{project.tags.join(" · ")}</span>
                  <a className="text-link" href={`/work/${project.id}`}>
                    Read case study <Arrow />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section
        className="testimonials-section section-space"
        aria-labelledby="testimonials-title"
      >
        <div className="wrap">
          <SectionLabel number="02">In their words</SectionLabel>
          <h2 id="testimonials-title" className="sr-only">
            What the people I support say
          </h2>
          <div className="quotes-grid">
            {testimonials.items.map((item, index) => (
              <figure className={`quote quote-${index}`} key={item.author}>
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <span className="quote-dash" aria-hidden="true" />
                  <span>
                    {item.author}
                    <small>{item.role}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section
        id="about"
        className="about-section wrap section-space"
        aria-labelledby="about-title"
      >
        <div className="about-heading">
          <SectionLabel number="03">The person behind the work</SectionLabel>
          <h2 id="about-title">
            Consider me
            <br />
            <em>in your corner.</em>
          </h2>
          <figure className="about-photo">
            <Image
              src="/images/ayomide-smiling.webp"
              alt="Ayomide smiling, wearing glasses and a yellow shirt"
              fill
              sizes="(max-width: 600px) 85vw, 370px"
            />
          </figure>
          <div className="about-signature" aria-hidden="true">
            Ayomide.
          </div>
          <p className="alias">
            Also known as <strong>Kardeeah</strong> in the Web3 communities I’ve
            worked with.
          </p>
        </div>
        <div className="about-body">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <dl className="about-facts">
            {about.highlights.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <a className="text-link" href={site.resumeUrl} download>
            Download my CV <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="experience">
          <p className="eyebrow">Where I’ve worked</p>
          <div className="experience-row">
            <div>
              <h3>Gloam</h3>
              <p>Community Operations Manager</p>
            </div>
            <div>
              <p>October – December 2026</p>
              <span>Contract · Nigeria · Previous role</span>
            </div>
          </div>
          <div className="experience-projects">
            {work.items.map((item) => (
              <div key={item.id}>
                <a href={`/work/${item.id}`}>
                  {item.title}
                  <Arrow />
                </a>
                <span>{item.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="expertise"
        className="expertise-section section-space"
        aria-labelledby="expertise-title"
      >
        <div className="wrap expertise-grid">
          <div>
            <SectionLabel number="04">What I take off your plate</SectionLabel>
            <h2 id="expertise-title">
              The details,
              <br />
              <em>handled.</em>
            </h2>
            <p className="section-intro">{expertise.lead}</p>
            <a className="text-link" href="#contact">
              Tell me what you need <Arrow />
            </a>
          </div>
          <div className="services">
            {expertise.items.map((item, index) => (
              <details key={item.title} className="service" open={index === 0}>
                <summary>
                  <span className="service-number">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <span className="details-icon" aria-hidden="true" />
                </summary>
                <div className="service-body">
                  <p>{item.description}</p>
                  <p className="service-tools">{item.tools.join(" / ")}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section
        id="packages"
        className="packages-section wrap section-space"
        aria-labelledby="packages-title"
      >
        <SectionLabel number="05">Ways to work together</SectionLabel>
        <div className="section-heading">
          <h2 id="packages-title">
            The right support.
            <br />
            <em>At your pace.</em>
          </h2>
          <p>{packages.lead}</p>
        </div>
        <div className="packages-grid">
          {packages.items.map((item, index) => (
            <article
              className={`package ${index === 1 ? "package-featured" : ""}`}
              key={item.name}
            >
              <p className="eyebrow">
                0{index + 1} /{" "}
                {index === 0
                  ? "Start small"
                  : index === 1
                    ? "Find your rhythm"
                    : "Make it happen"}
              </p>
              <h3>{item.name}</h3>
              <p className="package-tagline">{item.tagline}</p>
              <p className="package-description">{item.description}</p>
              <a
                className="text-link"
                href={item.cta.href}
                target={index === 1 ? "_blank" : undefined}
                rel={index === 1 ? "noopener noreferrer" : undefined}
              >
                {item.cta.label}
                <Arrow />
              </a>
            </article>
          ))}
        </div>
        <p className="package-footnote">
          Scope, hours, and rate are set together on the discovery call. Every
          engagement is different.
        </p>
      </section>
      <section
        className="process-section wrap section-space"
        aria-labelledby="process-title"
      >
        <div className="process-heading">
          <SectionLabel number="06">How I work</SectionLabel>
          <h2 id="process-title">
            A clear start.
            <br />
            <em>A steady rhythm.</em>
          </h2>
          <p>{process.lead}</p>
        </div>
        <ol className="process-list">
          {process.steps.map((step, index) => (
            <li key={step.title}>
              <span className="process-number">0{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="process-artifact">
                  <span aria-hidden="true">↳</span> {step.artifact}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section
        className="faq-section wrap section-space"
        aria-labelledby="faq-title"
      >
        <div>
          <SectionLabel number="07">A few things to know</SectionLabel>
          <h2 id="faq-title">
            Good questions.
            <br />
            <em>Clear answers.</em>
          </h2>
        </div>
        <div className="faq-list">
          {faq.items.map((item) => (
            <details key={item.question}>
              <summary>
                <h3>{item.question}</h3>
                <span className="details-icon" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section
        className="credentials wrap"
        aria-label="Training and certification"
      >
        <p className="eyebrow">A grounded foundation</p>
        {certifications.items.map((item) => (
          <div key={item.title}>
            <span className="credential-symbol" aria-hidden="true">
              ✳
            </span>
            <div>
              <h2>{item.title}</h2>
              <p>
                {item.issuer} · {item.description}
              </p>
            </div>
          </div>
        ))}
      </section>
      <section
        id="contact"
        className="contact-section section-space"
        aria-labelledby="contact-title"
      >
        <div className="wrap contact-grid">
          <div>
            <SectionLabel number="08">Let’s work together</SectionLabel>
            <h2 id="contact-title">
              What’s on
              <br />
              <em>your plate?</em>
            </h2>
            <p className="contact-intro">
              Tell me what’s taking up your time.
              <br />
              We’ll find a good place to start.
            </p>
            <a
              href={site.calendly}
              className="button button-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a 15-min call
              <Arrow />
            </a>
            <div className="contact-links">
              <a href={`mailto:${site.email}`}>
                {site.email}
                <Arrow />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                Find me on LinkedIn
                <Arrow />
              </a>
            </div>
            <p className="contact-note">
              <span className="status-dot" /> I reply within 24 hours.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
