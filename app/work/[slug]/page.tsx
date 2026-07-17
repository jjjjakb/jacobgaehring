import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import CaseStudy from "@/components/projects/CaseStudy";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return buildMetadata({
    title: p.title,
    description: p.summary,
    path: `/work/${p.slug}`,
    seo: p.seo,
    ogImage: p.hero,
  });
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  const all = getProjects();
  const idx = all.findIndex((p) => p.slug === project.slug);
  const next = all[(idx + 1) % all.length];
  return <CaseStudy project={project} next={next} />;
}
