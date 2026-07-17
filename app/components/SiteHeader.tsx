import Link from "next/link";
import { publicPath } from "../lib/site";

const LINKEDIN = "https://www.linkedin.com/in/samuel-menaged";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Samuel Menaged, home">
        <span className="brand-mark">SM</span>
        <span className="brand-copy">
          <strong>Samuel Menaged</strong>
          <small>Senior Software Engineer</small>
        </span>
      </Link>

      <nav className="site-nav" aria-label="Primary navigation">
        <Link href="/#work">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/lab/local-ai">Lab</Link>
        <a href={publicPath("/samuel-menaged-resume.pdf")}>Resume</a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer">
          LinkedIn <span aria-hidden="true">-&gt;</span>
        </a>
      </nav>
    </header>
  );
}
