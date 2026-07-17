import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const configuredBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").trim();
const basePath =
  !configuredBasePath || configuredBasePath === "/"
    ? ""
    : `${configuredBasePath.startsWith("/") ? "" : "/"}${configuredBasePath}`.replace(/\/+$/, "");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function publicPath(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalizedPath}`;
}

function absolutePublicUrl(path) {
  return `${new URL(siteUrl).origin}${publicPath(path)}`;
}

async function exportedHtml(route = "/") {
  const relativePath = route === "/" ? "../out/index.html" : `../out${route}/index.html`;
  return readFile(new URL(relativePath, import.meta.url), "utf8");
}

test("static export contains the current portfolio with evidence-first copy", async () => {
  const html = await exportedHtml();
  assert.match(html, /Samuel Menaged/);
  assert.match(html, /Senior Software Engineer/);
  assert.match(html, /Nexstar Media Group/);
  assert.match(html, /Samsung and LG delivered/);
  assert.match(html, /Vizio active/);
  assert.match(html, /Job matching and review workflow/);
  assert.match(html, /LegalLink/);
  assert.match(html, /Campfire/);
  assert.match(html, /Local AI and always-on agents/);
  assert.match(html, /Read full case study/);
  assert.match(html, /Download resume/);
  assert.ok(html.includes(publicPath("/_next/")));
  assert.ok(html.includes(`href="${publicPath("/favicon.svg")}`));
  assert.ok(html.includes(`href="${publicPath("/samuel-menaged-resume.pdf")}"`));
  assert.ok(html.includes(`href="${publicPath("/work/ctv-platforms/")}"`));
  assert.ok(html.includes(`rel="canonical" href="${absolutePublicUrl("/")}"`));

  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
  assert.doesNotMatch(html, /\u2014/);
});

test("case-study routes expose ownership, architecture, and limits", async () => {
  const [ctv, jobbot, campfire, legal, lab] = await Promise.all([
    exportedHtml("/work/ctv-platforms"),
    exportedHtml("/work/job-application-workflow"),
    exportedHtml("/work/campfire"),
    exportedHtml("/work/legallink"),
    exportedHtml("/lab/local-ai"),
  ]);

  assert.match(ctv, /three Samsung TVs, two LG TVs, and two Vizio TVs/i);
  assert.match(ctv, /OpenAPI schemas/i);
  assert.match(ctv, /Evidence and limits/i);
  assert.ok(
    ctv.includes(
      `rel="canonical" href="${absolutePublicUrl("/work/ctv-platforms/")}"`,
    ),
  );

  assert.match(jobbot, /roughly 300 applications/i);
  assert.match(jobbot, /did not autonomously submit/i);
  assert.match(jobbot, /CAPTCHA/);

  assert.match(campfire, /first among eight teams/i);
  assert.match(campfire, /maximum of 20 questions/i);
  assert.match(campfire, /does not claim causation/i);

  assert.match(legal, /thousands of case examples/i);
  assert.match(legal, /assessed qualitatively/i);
  assert.match(legal, /2nd Place Overall/i);

  assert.match(lab, /Hermes is an existing agent platform/i);
  assert.match(lab, /This calculator starts empty/i);
  assert.ok(
    lab.includes(`rel="canonical" href="${absolutePublicUrl("/lab/local-ai/")}"`),
  );
  assert.doesNotMatch(lab, /Monthly Bill|Earnings Chart/i);
});

test("removes disposable starter code and stale dependencies", async () => {
  const [page, layout, packageJson, portfolio, data] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/portfolio/Portfolio.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/data/portfolio.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<Portfolio \/>/);
  assert.match(layout, /Samuel Menaged/);
  assert.match(layout, /og\.png/);
  assert.doesNotMatch(`${page}${layout}${portfolio}${data}`, /SkeletonPreview|codex-preview|\u2014/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)));
  await assert.rejects(access(new URL("../app/_sites-preview/preview.css", import.meta.url)));
});
