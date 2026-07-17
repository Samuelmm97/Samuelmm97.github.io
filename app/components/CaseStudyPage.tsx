import Link from "next/link";
import { CostCalculator } from "./CostCalculator";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { getAdjacentProjects, type PortfolioProject } from "../data/portfolio";

export function CaseStudyPage({ project }: { project: PortfolioProject }) {
  const { previous, next } = getAdjacentProjects(project.slug);
  const isLab = project.slug === "local-ai";

  return (
    <>
      <a className="skip-link" href="#case-content">
        Skip to case study
      </a>
      <SiteHeader />

      <main id="case-content" className={`case-page accent-${project.accent}`}>
        <section className="case-hero page-frame">
          <div className="case-breadcrumb">
            <Link href="/#work">&lt;- Back to all work</Link>
            <span>{project.index} / 06</span>
          </div>

          <div className="case-hero-grid">
            <div>
              <p className="case-kicker">
                {project.category} / {project.organization}
              </p>
              <h1>{project.title}</h1>
              <p className="case-opening">{project.opening}</p>

              {project.publicLinks && (
                <div className="case-public-links" aria-label="Public project evidence">
                  {project.publicLinks.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} -&gt;
                    </a>
                  ))}
                </div>
              )}
            </div>

            <dl className="case-facts">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>{project.period}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{project.team}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
            </dl>
          </div>

          <div className="case-metrics" aria-label="Project summary metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="case-system-band">
          <div className="page-frame">
            <div className="case-flow-heading">
              <p className="section-label">Sanitized system trace</p>
              <p>{project.summary}</p>
            </div>

            <ol className="case-flow" aria-label={`${project.title} system flow`}>
              {project.flow.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>

            <div className="case-stack" aria-label="Technologies used">
              {project.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="case-body page-frame">
          <aside className="case-toc" aria-label="Case study contents">
            <p>Contents</p>
            <ol>
              {project.sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#section-${index + 1}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#evidence-limits">
                  <span>{String(project.sections.length + 1).padStart(2, "0")}</span>
                  Evidence and limits
                </a>
              </li>
            </ol>
          </aside>

          <div className="case-sections">
            {project.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.title}>
                <div className="case-section-number">{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <h2>{section.title}</h2>
                  {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <section id="evidence-limits" className="evidence-limit">
              <div className="case-section-number">
                {String(project.sections.length + 1).padStart(2, "0")}
              </div>
              <div>
                <h2>Evidence and limits</h2>
                <p>{project.evidenceLimit}</p>
                {project.publicLinks && (
                  <div className="evidence-actions">
                    {project.publicLinks.map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label} -&gt;
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </section>

        {isLab && (
          <div className="page-frame calculator-wrap">
            <CostCalculator />
          </div>
        )}

        <nav className="case-next page-frame" aria-label="Other case studies">
          {previous && (
            <Link href={previous.href}>
              <span>&lt;- Previous</span>
              <strong>{previous.title}</strong>
            </Link>
          )}
          {next && (
            <Link href={next.href}>
              <span>Next -&gt;</span>
              <strong>{next.title}</strong>
            </Link>
          )}
        </nav>

        <div className="back-to-work page-frame">
          <Link href="/#work">&lt;- Back to all work</Link>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
