import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "../../components/CaseStudyPage";
import { getProject, workProjects } from "../../data/portfolio";
import { absolutePublicUrl } from "../../lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return workProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.slug === "local-ai") return {};

  return {
    title: `${project.title} | Samuel Menaged`,
    description: project.summary,
    alternates: {
      canonical: absolutePublicUrl(`${project.href}/`),
    },
  };
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.slug === "local-ai") notFound();

  return <CaseStudyPage project={project} />;
}
