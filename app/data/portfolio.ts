export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type PortfolioProject = {
  slug: string;
  href: string;
  index: string;
  accent: "blue" | "lime" | "orange" | "violet" | "ink" | "cyan";
  category: string;
  organization: string;
  period: string;
  title: string;
  summary: string;
  role: string;
  team: string;
  status: string;
  stack: string[];
  metrics: ProjectMetric[];
  flow: string[];
  opening: string;
  sections: ProjectSection[];
  evidenceLimit: string;
  publicLinks?: ProjectLink[];
};

const LINKEDIN_POST_TINDER =
  "https://www.linkedin.com/posts/samuel-menaged_i-just-finished-my-summer-internship-at-tinder-activity-6971479908011098112-W-RP";

const LINKEDIN_POST_LEGALLINK =
  "https://www.linkedin.com/posts/samuel-menaged_hackathon-legaltech-artificialintelligence-activity-7068947879208112128-N3OE";

export const projects: PortfolioProject[] = [
  {
    slug: "ctv-platforms",
    href: "/work/ctv-platforms",
    index: "01",
    accent: "blue",
    category: "Professional work",
    organization: "Nexstar / formerly TEGNA",
    period: "Oct 2025 to present",
    title: "Web CTV platforms",
    summary:
      "I work on web applications for Samsung, LG, and Vizio televisions. I helped deliver Samsung and LG, am actively developing Vizio, and designed testing and release systems that catch device-specific regressions before certification.",
    role: "Senior Software Engineer",
    team: "Approximately 11 engineers and QA members",
    status: "Samsung and LG delivered. Vizio in active development.",
    stack: ["TypeScript", "Playwright", "Azure DevOps", "OpenAPI", "CTV web runtimes"],
    metrics: [
      { value: "7", label: "physical TVs" },
      { value: "2020-2025", label: "model years" },
      { value: "2", label: "platforms delivered" },
    ],
    flow: ["Build", "Browser tests", "Nightly TV tests", "Release checks", "Platform delivery"],
    opening:
      "Shipping the same web product on televisions is not the same as shipping it in a desktop browser. Vendor APIs, certification rules, remote input, accessibility, lifecycle behavior, and older Chromium versions all change the release surface.",
    sections: [
      {
        title: "The platform sequence",
        paragraphs: [
          "The team started with Samsung, then moved to LG. Both applications were delivered. Vizio is the current platform under active development.",
          "My work covered implementation, release readiness, test infrastructure, and the handoff of platform-specific knowledge to QA.",
        ],
      },
      {
        title: "What I owned",
        bullets: [
          "Designed and built the browser and on-device Playwright test approaches.",
          "Made the major device-lab decisions with approval from the IT department.",
          "Turned vendor release requirements into automated checks.",
          "Trained QA on new platforms, platform behavior, and release workflows.",
          "Built pipeline automation for testing, documentation, Jira workflows, production smoke tests, and API contracts.",
        ],
      },
      {
        title: "Testing on actual televisions",
        paragraphs: [
          "The device lab contains three Samsung TVs, two LG TVs, and two Vizio TVs spanning model years 2020 through 2025.",
          "Browser suites run on every build. Playwright suites on physical TVs run nightly. That combination gives fast feedback during development and coverage of hardware and browser-version differences that desktop testing cannot reproduce.",
        ],
      },
      {
        title: "Certification requirements as tests",
        paragraphs: [
          "Samsung and LG publish release checklists that cover behavior beyond ordinary web application testing. I used those requirements to build automated release checks before submission.",
        ],
        bullets: [
          "Remote key handling",
          "Captions",
          "Text-to-speech behavior",
          "Application lifecycle requirements",
          "Other platform-specific release checks",
        ],
      },
      {
        title: "A pipeline that grew with the product",
        paragraphs: [
          "The Azure DevOps pipeline existed from the beginning and initially focused on producing and distributing builds. I expanded it over time into a broader release system.",
        ],
        bullets: [
          "Run automated tests and package platform builds.",
          "Synchronize documentation used across teams and platforms.",
          "Automate Jira change-log and workflow steps.",
          "Run smoke tests against production stations.",
          "Enforce the OpenAPI schemas the application expects so backend regressions fail in the pipeline.",
        ],
      },
      {
        title: "Outcome",
        paragraphs: [
          "The lab and nightly tests caught regressions on older televisions that would have been missed because of Chromium differences. Automated checklist coverage also surfaced release blockers such as missing remote handling, captions, text-to-speech, and lifecycle behavior before certification.",
        ],
      },
    ],
    evidenceLimit:
      "This is proprietary professional work. The case study uses a sanitized system diagram and specific responsibilities, not internal source code, screenshots, or customer data.",
  },
  {
    slug: "job-application-workflow",
    href: "/work/job-application-workflow",
    index: "02",
    accent: "lime",
    category: "Independent project",
    organization: "Private source",
    period: "Current",
    title: "Job matching and review workflow",
    summary:
      "I built a private system that collects and ranks openings against my resume and preferences, prepares application material, and hands approved fields to a browser workflow. It has supported roughly 300 applications, all reviewed and submitted by me.",
    role: "Designer and developer",
    team: "Independent build",
    status: "Actively used in my own job search",
    stack: ["Python", "FastAPI", "Pydantic", "SQLite", "Playwright", "Telegram"],
    metrics: [
      { value: "~300", label: "applications supported" },
      { value: "3", label: "ATS collectors" },
      { value: "0", label: "automatic submissions" },
    ],
    flow: ["Collect", "Normalize", "Rank", "Prepare", "Review", "Manual submit"],
    opening:
      "The problem was not finding more job listings. It was spending less time on loosely relevant roles and more time on applications that actually matched.",
    sections: [
      {
        title: "Collection and normalization",
        paragraphs: [
          "Collectors read public Greenhouse, Lever, and Ashby boards and normalize the openings into a local SQLite workflow. Source validation fails safely when a board moves or disappears.",
        ],
      },
      {
        title: "Ranking for fit",
        paragraphs: [
          "A deterministic scoring layer evaluates role family, seniority, location, technologies, company preferences, and negative signals. It assigns A+, A, B, C, or Reject tiers and limits repeated jobs from the same company.",
          "The main benefit is application quality. The queue makes highly relevant jobs easier to find and loosely related jobs easier to skip. Reduced filtering time is useful, but secondary.",
        ],
      },
      {
        title: "Auditable application packets",
        bullets: [
          "Fit analysis",
          "Resume tailoring notes and generated PDF",
          "Cover letter draft",
          "Draft application answers",
          "Recruiter message",
          "AI prompt, output, and manual-review artifacts",
        ],
      },
      {
        title: "Review from phone or Telegram",
        paragraphs: [
          "A FastAPI-backed mobile PWA and Telegram reports expose the ranked queue, packet contents, and status actions. The workflow keeps the decision visible instead of hiding it behind a batch process.",
        ],
      },
      {
        title: "Browser handoff with hard safety boundaries",
        paragraphs: [
          "Playwright can fill approved identity, profile, and document fields for supported ATS pages. It pauses before submission and fails closed on unsupported pages.",
        ],
        bullets: [
          "CAPTCHA",
          "Work authorization and sponsorship",
          "EEO, demographic, veteran, and disability questions",
          "Salary and compensation questions",
          "Legal acknowledgements and signatures",
          "Citizenship, sanctions, and export-control questions",
          "AI-use disclosures and factual claims",
        ],
      },
      {
        title: "Human responsibility",
        paragraphs: [
          "I review each packet, answer sensitive questions, and click submit myself. The system supported roughly 300 applications, but it did not autonomously submit them.",
        ],
      },
    ],
    evidenceLimit:
      "The repository is private. Application answers, target employers, personal contact data, credentials, network details, and deployment infrastructure are intentionally excluded. The diagram here is a sanitized representation of the implemented system.",
  },
  {
    slug: "grubbrr-platform",
    href: "/work/grubbrr-platform",
    index: "03",
    accent: "orange",
    category: "Professional work",
    organization: "GRUBBRR",
    period: "May 2023 to Oct 2025",
    title: "Payments, accessibility, and kiosk platforms",
    summary:
      "I built software that connected self-service kiosks to payment processors, printers, scanners, accessibility tools, and health monitoring across Windows, Tizen, and Android.",
    role: "Software Engineer",
    team: "Cross-functional product and platform teams",
    status: "Production integrations, enterprise pilots, and clearly scoped demos",
    stack: ["TypeScript", "Node.js", ".NET Core", "Tauri v2", "Angular", "Svelte"],
    metrics: [
      { value: "7", label: "payment processors" },
      { value: "3", label: "operating platforms" },
      { value: "~150", label: "kiosks monitored" },
    ],
    flow: ["Web UI", "Shared integration layer", "OS bridge", "Payments and devices", "Health signals"],
    opening:
      "A self-service kiosk sits between a web interface and a long list of things that can fail: payment terminals, printers, scanners, operating systems, accessibility software, and networked services. My work focused on making those pieces behave like one platform.",
    sections: [
      {
        title: "A shared hardware layer",
        paragraphs: [
          "I built a Node.js hardware integration layer used across Tizen, Windows, and Android kiosk platforms. It connected payment devices, receipt printers, scanners, and related peripherals behind a shared application surface.",
        ],
      },
      {
        title: "Payment integrations",
        paragraphs: [
          "I integrated seven payment processors, including Genius Pay, Verifone, Adyen, and FreedomPay. These integrations were major customer requirements and a meaningful part of enterprise demonstrations and evaluations.",
        ],
      },
      {
        title: "Accessible ordering",
        paragraphs: [
          "The design team created the UI direction. I designed the frontend implementation and integrated JAWS screen-reader support.",
          "The mode was a differentiating requirement for large customers and was used in demos that helped the team pursue enterprise deals.",
        ],
      },
      {
        title: "Android through Tauri v2",
        paragraphs: [
          "The application originally used Tauri v1. I upgraded it to Tauri v2 so the platform could support Android, then implemented USB services for receipt printing.",
          "That work reached several pilots while I was there. I do not claim later production status that I did not directly observe.",
        ],
      },
      {
        title: "Amazon One prototype",
        paragraphs: [
          "I integrated the Amazon One SDK for a palm-reader prototype. It reached internal demonstrations and demos with Amazon's team while I was there. It did not reach production during my tenure.",
        ],
      },
      {
        title: "Health and observability",
        paragraphs: [
          "I built .NET Core services and API endpoints used by frontend tooling to report kiosk health and improve observability across deployments of up to approximately 150 kiosks.",
        ],
      },
    ],
    evidenceLimit:
      "The source and customer details are proprietary. This case study distinguishes production integrations from pilots and demos, and it does not make claims about rollout status after my departure.",
  },
  {
    slug: "local-ai",
    href: "/lab/local-ai",
    index: "04",
    accent: "violet",
    category: "Personal lab",
    organization: "Self-hosted systems",
    period: "Current",
    title: "Local AI and always-on agents",
    summary:
      "My home lab combines an always-on Hermes gateway with an Ubuntu RTX 5090 workstation for local inference and self-hosted agent experiments. Spare GPU capacity can also be made available for paid compute workloads.",
    role: "Designer and operator",
    team: "Personal infrastructure",
    status: "Active platform and ongoing experiments",
    stack: ["Hermes", "Telegram", "Ubuntu", "RTX 5090", "Local and cloud inference", "Watchdogs"],
    metrics: [
      { value: "5", label: "agent profiles" },
      { value: "32 GB", label: "GPU memory" },
      { value: "24/7", label: "gateway availability" },
    ],
    flow: ["Phone", "Telegram", "Hermes gateway", "Agent profile", "Local or cloud model", "Tools"],
    opening:
      "I wanted to see what 24/7 agent workflows look like when the compute is in my home lab and can be routed between local models and cloud services. The goal is cost control, privacy, and experimentation, not a claim that local models equal the strongest hosted models.",
    sections: [
      {
        title: "Current topology",
        paragraphs: [
          "A phone connects through Telegram to an always-on Hermes gateway. The gateway selects one of five specialized profiles, routes work to local or cloud inference, and exposes the tools and automations available to that profile.",
        ],
      },
      {
        title: "What I built around Hermes",
        paragraphs: [
          "Hermes is an existing agent platform. I did not author it. I designed and operate the system around it: specialized profiles, messaging access, inference routes, gateway services, keep-awake behavior, scheduled watchdogs, and recovery routines.",
        ],
      },
      {
        title: "Current compute",
        bullets: [
          "Ubuntu workstation",
          "AMD Ryzen 9 9950X3D",
          "NVIDIA RTX 5090 with about 32 GB of VRAM",
          "64 GB of system memory",
          "Approximately 6 TB of NVMe storage",
        ],
      },
      {
        title: "Two host roles",
        paragraphs: [
          "The Windows host keeps the Hermes gateway and watchdog services available. The Ubuntu workstation supplies GPU inference when an experiment needs local compute.",
          "The RTX 5090 can be used for local inference or listed for paid Vast.ai workloads when the capacity is not needed locally. The point of the hosting experiment is learning how to repurpose the same compute, not publishing private earnings or payback claims.",
        ],
      },
      {
        title: "Multi-agent experiments",
        paragraphs: [
          "I have also evaluated Paperclip as a self-hosted multi-agent orchestration layer for long-running goal work. It is presented here as an infrastructure experiment only.",
        ],
      },
      {
        title: "What the lab is for",
        bullets: [
          "Compare local and hosted model tradeoffs firsthand.",
          "Keep selected context and workflows under local control.",
          "Learn how watchdogs, recovery, tools, and profile isolation affect agent reliability.",
          "Reuse GPU capacity across inference and hosting experiments.",
        ],
      },
    ],
    evidenceLimit:
      "Private prompts, credentials, network addresses, host identifiers, energy screenshots, purchase costs, rental earnings, invoices, and payback calculations are excluded. The cost calculator below starts empty and uses only the visitor's assumptions.",
  },
  {
    slug: "legallink",
    href: "/work/legallink",
    index: "05",
    accent: "cyan",
    category: "Hackathon",
    organization: "Morgan & Morgan",
    period: "2023 / 48 hours",
    title: "LegalLink",
    summary:
      "Our team built an AI-assisted legal intake and case-grading prototype. I built the backend APIs, integrated document parsing, OCR, and OpenAI services, and created a fine-tuned grading model from thousands of human-graded case examples.",
    role: "Backend and AI engineer",
    team: "Cross-functional hackathon team",
    status: "48-hour prototype",
    stack: ["Node.js", "Python", "OpenAI API", "Azure image-to-text", "PDF parsing"],
    metrics: [
      { value: "2nd", label: "overall" },
      { value: "3", label: "awards" },
      { value: "48h", label: "build time" },
    ],
    flow: ["Case files", "PDF and OCR pipeline", "Case APIs", "Fine-tuned model", "Grade and evidence"],
    opening:
      "Legal teams already had human case grades and source documents. Our 48-hour prototype tested whether those examples could support faster, more explainable case review.",
    sections: [
      {
        title: "What I owned",
        paragraphs: [
          "I created the backend API endpoints used by the frontend and integrated the services needed to turn source documents into case data.",
        ],
      },
      {
        title: "Document pipeline",
        paragraphs: [
          "Python PDF parsing and Azure image-to-text services converted uploaded case material into usable context. The backend then supplied that information to the application and AI workflow.",
        ],
      },
      {
        title: "Fine-tuning experiment",
        paragraphs: [
          "I created a fine-tuned model using thousands of case examples with human grades. The prototype returned a grade along with green and red flags so the reasoning was visible instead of being reduced to one unexplained number.",
        ],
      },
      {
        title: "Evaluation limits",
        paragraphs: [
          "The team had about 48 hours, so model quality was assessed qualitatively. I do not claim a measured accuracy improvement that the event did not give us time to establish.",
        ],
      },
      {
        title: "Outcome",
        bullets: ["2nd Place Overall", "Most Popular Vote", "Best Client Experience"],
      },
    ],
    evidenceLimit:
      "The repository was private and the working files remained in a Morgan & Morgan document drive. The public link verifies the awards, not source-code availability or production deployment.",
    publicLinks: [{ label: "View public award evidence", href: LINKEDIN_POST_LEGALLINK }],
  },
  {
    slug: "campfire",
    href: "/work/campfire",
    index: "06",
    accent: "ink",
    category: "Hackathon",
    organization: "Tinder",
    period: "2022 / 24 hours",
    title: "Campfire",
    summary:
      "Campfire was a first-place Tindership prototype for a turn-based game that helped matched users move from light questions into more personal conversation. I helped shape the concept and led the two-person backend implementation.",
    role: "Backend lead within the hackathon team",
    team: "Cross-functional team with a two-person backend group",
    status: "First-place internal prototype",
    stack: ["Node.js", "Express.js", "MongoDB", "Postman", "Polling client"],
    metrics: [
      { value: "1st", label: "of 8 teams" },
      { value: "24h", label: "build time" },
      { value: "4", label: "question levels" },
    ],
    flow: ["Match", "Question", "Two responses", "Advance turn", "Deeper level"],
    opening:
      "The prompt was simply to improve engagement. Our team focused on the gap between matching and having a meaningful conversation.",
    sections: [
      {
        title: "The product idea",
        paragraphs: [
          "Campfire was a two-user question game played after a match. The demo set contained about 100 questions assigned to four levels, from light prompts to more personal conversation.",
        ],
      },
      {
        title: "The state model",
        paragraphs: [
          "Each user took a turn on the current question. When both turns were complete, the system assigned the next question, incremented the completed-turn count, and reset both users for the next round.",
          "Every five completed turns moved the game to a deeper level, up to four levels and a maximum of 20 questions. The demo client polled for game state.",
        ],
      },
      {
        title: "What I owned",
        bullets: [
          "Helped shape the product idea and progression model.",
          "Led the two-person backend implementation with Robert Zhao.",
          "Built the Node.js and Express API endpoints.",
          "Designed the MongoDB question and game-state model.",
          "Created the system-level architecture diagram.",
        ],
      },
      {
        title: "The demo",
        paragraphs: [
          "The team presented the Figma design. Because the frontend prototype was not completed, I demonstrated the working backend through Postman and showed the system architecture in the slide deck.",
        ],
      },
      {
        title: "Proposed production path",
        paragraphs: [
          "I met with the lead of Tinder's internal games service, who confirmed that the existing service fit the idea. That was the proposed production integration path, not something implemented during the prototype.",
        ],
      },
      {
        title: "Outcome and what happened later",
        paragraphs: [
          "Campfire placed first among eight teams. During judging, Tinder's CTO responded, \"Ship it.\" The judges described the presentation and engagement idea positively.",
          "Tinder later continued exploring prompts and game-like conversation experiences. There is no public evidence connecting those products to Campfire, so this case study does not claim causation or that the prototype shipped.",
        ],
      },
    ],
    evidenceLimit:
      "The private repository, Figma, and architecture deck remained on the company laptop. The public internship post verifies the hackathon win, while implementation detail comes from my direct work on the prototype.",
    publicLinks: [
      { label: "View internship and hackathon post", href: LINKEDIN_POST_TINDER },
      { label: "Robert Zhao, backend collaborator", href: "https://www.linkedin.com/in/robert-zhao-037247190" },
    ],
  },
];

export const workProjects = projects.filter((project) => project.slug !== "local-ai");

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };

  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
