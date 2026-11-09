import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import WorkExplorer from "@/components/WorkExplorer";
import { projects, work } from "@/content/site";

// Only the projects listed in content/site.ts get a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.id === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.line ?? work.placeholderText,
    alternates: { canonical: `/work/${p.id}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  if (!projects.some((p) => p.id === slug)) notFound();
  return (
    <div className="work wscreen">
      <SiteHeader current="work" />
      <WorkExplorer />
    </div>
  );
}
