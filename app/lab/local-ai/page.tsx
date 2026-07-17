import type { Metadata } from "next";
import { CaseStudyPage } from "../../components/CaseStudyPage";
import { getProject } from "../../data/portfolio";
import { absolutePublicUrl } from "../../lib/site";

const project = getProject("local-ai");

export const metadata: Metadata = {
  title: "Local AI and home lab | Samuel Menaged",
  description:
    "An always-on Hermes gateway, specialized agent profiles, local and cloud inference, watchdog recovery, and repurposable GPU compute.",
  alternates: {
    canonical: absolutePublicUrl("/lab/local-ai/"),
  },
};

export default function LocalAiPage() {
  if (!project) return null;
  return <CaseStudyPage project={project} />;
}
