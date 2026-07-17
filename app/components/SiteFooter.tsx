import { publicPath } from "../lib/site";

const LINKEDIN = "https://www.linkedin.com/in/samuel-menaged";
const GITHUB = "https://github.com/Samuelmm97";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-grid page-frame">
        <div>
          <p className="section-label">Contact</p>
          <h2>Thanks for taking the time to look through my work.</h2>
          <p className="footer-copy">
            If the experience here is relevant to your team, the easiest ways to reach me are below.
          </p>
        </div>

        <div className="footer-links" aria-label="Contact links">
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <strong>Professional profile -&gt;</strong>
          </a>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <strong>Samuelmm97 -&gt;</strong>
          </a>
          <a href={publicPath("/samuel-menaged-resume.pdf")}>
            <span>Resume</span>
            <strong>Download PDF -&gt;</strong>
          </a>
        </div>
      </div>

      <div className="footer-meta page-frame">
        <span>Samuel Menaged</span>
        <span>Fort Lauderdale, Florida</span>
        <span>Built from verified work, not placeholder copy</span>
      </div>
    </footer>
  );
}
