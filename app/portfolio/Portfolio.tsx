import Link from "next/link";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { projects } from "../data/portfolio";
import { publicPath } from "../lib/site";

const LINKEDIN = "https://www.linkedin.com/in/samuel-menaged";
const GITHUB = "https://github.com/Samuelmm97";

const evidence = [
  { value: "NEXSTAR", label: "Senior Software Engineer" },
  { value: "2", label: "CTV platforms delivered" },
  { value: "1ST", label: "Tindership Hackathon" },
  { value: "3", label: "LegalLink awards" },
];

const experience = [
  {
    period: "Oct 2025 to present",
    company: "Nexstar Media Group",
    note: "Formerly TEGNA",
    role: "Senior Software Engineer",
    summary:
      "Web CTV delivery across Samsung, LG, and Vizio, plus physical-device testing, certification automation, API contracts, and release infrastructure.",
    proof: "Samsung and LG delivered / Vizio active / 7-TV lab",
  },
  {
    period: "May 2023 to Oct 2025",
    company: "GRUBBRR",
    note: "Boca Raton, Florida",
    role: "Software Engineer",
    summary:
      "Cross-platform kiosk software spanning payments, accessibility, hardware integrations, Android support, and deployment health.",
    proof: "7 processors / 3 operating platforms / up to about 150 kiosks",
  },
  {
    period: "May 2022 to Aug 2022",
    company: "Tinder",
    note: "Los Angeles, California",
    role: "Software Engineer Intern",
    summary:
      "Backend product work and a first-place Tindership prototype for a structured post-match conversation game.",
    proof: "First among 8 teams / 24-hour build",
  },
  {
    period: "Dec 2021 to May 2022",
    company: "UKG",
    note: "Weston, Florida",
    role: "Software Engineer Intern",
    summary:
      "CI/CD and TLS automation, plus an internal hackathon project for matching employees by shared hobbies.",
    proof: "Platform automation / internal product experiment",
  },
];

const capabilities = [
  {
    name: "Product and frontend engineering",
    proof: "CTV platforms and GRUBBRR",
    links: ["/work/ctv-platforms", "/work/grubbrr-platform"],
  },
  {
    name: "Backend and API design",
    proof: "Campfire, LegalLink, and the job matching workflow",
    links: ["/work/campfire", "/work/legallink", "/work/job-application-workflow"],
  },
  {
    name: "Testing and release systems",
    proof: "Playwright on each build and nightly on physical TVs",
    links: ["/work/ctv-platforms"],
  },
  {
    name: "Applied AI",
    proof: "LegalLink, application review, and local agent experiments",
    links: ["/work/legallink", "/work/job-application-workflow", "/lab/local-ai"],
  },
  {
    name: "Hardware and platform integration",
    proof: "Kiosk peripherals, connected TVs, and home-lab compute",
    links: ["/work/grubbrr-platform", "/work/ctv-platforms", "/lab/local-ai"],
  },
];

export function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main-content">
        <section className="home-hero page-frame">
          <div className="hero-copy">
            <p className="hero-role">Senior Software Engineer</p>
            <h1>Samuel Menaged</h1>
            <p className="hero-lede">
              I currently build web applications for connected TVs at Nexstar. My work spans product
              interfaces, backend systems, hardware integrations, test automation, and applied AI.
              Outside work, I run a home lab for local models and always-on agent experiments.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View selected work
              </a>
              <a className="button button-secondary" href={publicPath("/samuel-menaged-resume.pdf")}>
                Download resume
              </a>
            </div>
            <div className="hero-links">
              <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn -&gt;</a>
              <a href={GITHUB} target="_blank" rel="noreferrer">GitHub -&gt;</a>
            </div>
          </div>

          <div className="hero-system" aria-label="Areas of engineering work">
            <div className="system-head">
              <span>Current engineering surface</span>
              <span>4 connected layers</span>
            </div>
            <div className="system-lanes">
              <div className="system-lane lane-blue">
                <span>01</span>
                <strong>Product surfaces</strong>
                <small>CTV applications / kiosk interfaces</small>
              </div>
              <div className="system-lane lane-orange">
                <span>02</span>
                <strong>Platform services</strong>
                <small>APIs / payments / hardware bridges</small>
              </div>
              <div className="system-lane lane-lime">
                <span>03</span>
                <strong>Release systems</strong>
                <small>Playwright / CI/CD / contracts</small>
              </div>
              <div className="system-lane lane-violet">
                <span>04</span>
                <strong>Applied AI</strong>
                <small>Agent workflows / local inference</small>
              </div>
            </div>
            <div className="system-foot">
              <i aria-hidden="true" />
              <span>Each layer is documented in the work below</span>
            </div>
          </div>
        </section>

        <section className="evidence-strip page-frame" aria-label="Career highlights">
          {evidence.map((item, index) => (
            <div key={item.label}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </section>

        <section className="work-section" id="work">
          <div className="section-intro page-frame">
            <div>
              <p className="section-label">Selected work / 01 to 06</p>
              <h2>Work with enough detail to inspect.</h2>
            </div>
            <p>
              The overview is designed for a fast scan. Every entry links to a full case study with
              ownership, architecture, decisions, outcomes, and the limits of what can be shown publicly.
            </p>
          </div>

          <div className="project-list page-frame">
            {projects.map((project) => (
              <article key={project.slug} className={`project-row accent-${project.accent}`}>
                <Link className="project-main-link" href={project.href}>
                  <div className="project-index">
                    <span>{project.index}</span>
                    <i aria-hidden="true" />
                  </div>
                  <div className="project-copy">
                    <p>
                      {project.category} / {project.organization} / {project.period}
                    </p>
                    <h3>{project.title}</h3>
                    <div className="project-summary">{project.summary}</div>
                    <div className="project-metrics" aria-label="Project facts">
                      {project.metrics.map((metric) => (
                        <span key={metric.label}>
                          <strong>{metric.value}</strong> {metric.label}
                        </span>
                      ))}
                    </div>
                    <span className="full-case-link">
                      {project.slug === "local-ai" ? "Read the lab notes" : "Read full case study"} -&gt;
                    </span>
                  </div>
                </Link>

                {project.publicLinks && (
                  <div className="project-proof-links">
                    {project.publicLinks.slice(0, 1).map((link) => (
                      <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                        {link.label} -&gt;
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section page-frame" id="experience">
          <div className="section-intro compact-intro">
            <div>
              <p className="section-label">Experience</p>
              <h2>The work behind the projects.</h2>
            </div>
            <p>Current employment, earlier product roles, and the constraints that shaped the systems above.</p>
          </div>

          <div className="experience-list">
            {experience.map((item, index) => (
              <article key={item.company}>
                <div className="experience-index">{String(index + 1).padStart(2, "0")}</div>
                <div className="experience-company">
                  <p>{item.period}</p>
                  <h3>{item.company}</h3>
                  <span>{item.note}</span>
                </div>
                <div className="experience-detail">
                  <h4>{item.role}</h4>
                  <p>{item.summary}</p>
                  <small>{item.proof}</small>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="lab-preview">
          <div className="lab-grid page-frame">
            <div className="lab-copy">
              <p className="section-label light-label">Home lab / current topology</p>
              <h2>Local AI, routed like a service.</h2>
              <p>
                Phone through Telegram, an always-on Hermes gateway, specialized agent profiles,
                local or cloud inference, and the tools attached to each profile.
              </p>
              <p className="lab-caveat">
                I designed and operate the platform around Hermes. I do not claim authorship of Hermes,
                and I do not claim local models match the strongest hosted models.
              </p>
              <Link className="button button-light" href="/lab/local-ai">
                Read the full lab notes -&gt;
              </Link>
            </div>

            <div className="lab-topology" aria-label="Home lab topology">
              <div className="topology-head">
                <span>Request path</span>
                <span>Current</span>
              </div>
              {[
                ["01", "Phone", "Telegram access"],
                ["02", "Windows host", "Hermes gateway and watchdogs"],
                ["03", "Agent profile", "Five specialized routes"],
                ["04", "Inference", "Local GPU or cloud model"],
                ["05", "Tools", "Automations and services"],
              ].map(([number, title, note]) => (
                <div className="topology-node" key={number}>
                  <span>{number}</span>
                  <strong>{title}</strong>
                  <small>{note}</small>
                  <i aria-hidden="true" />
                </div>
              ))}
              <div className="topology-hardware">
                <span>Ubuntu compute</span>
                <strong>Ryzen 9 9950X3D / RTX 5090 / 64 GB RAM / about 6 TB NVMe</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="capabilities-section page-frame" id="about">
          <div className="section-intro compact-intro">
            <div>
              <p className="section-label">Capabilities with evidence</p>
              <h2>No skill bars.</h2>
            </div>
            <p>Each area below points back to work where the capability was actually used.</p>
          </div>

          <div className="capability-list">
            {capabilities.map((capability, index) => (
              <article key={capability.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{capability.name}</h3>
                  <p>{capability.proof}</p>
                </div>
                <div className="capability-links">
                  {capability.links.map((href) => (
                    <Link key={href} href={href} aria-label={`Open evidence for ${capability.name}`}>
                      -&gt;
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="about-note">
            <p className="section-label">About</p>
            <p>
              I like work that crosses normal boundaries: web applications running on televisions,
              software talking to physical hardware, release requirements turned into tests, and AI
              systems that need clear human controls. My home lab is where I continue testing those
              ideas outside work.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
