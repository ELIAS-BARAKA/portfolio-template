import { notFound } from "next/navigation"

import { ProjectDetailContent } from "@/components/portfolio/project-detail-content"
import { PortfolioShell } from "@/components/portfolio/portfolio-shell"
import { SiteFooter } from "@/components/portfolio/site-footer"
import { SiteHeader } from "@/components/portfolio/site-header"
import {
  getProjectBySlug,
  portfolioProjectSlugs,
} from "@/lib/portfolio-projects"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return portfolioProjectSlugs.map((slug) => ({ slug }))
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) {
    notFound()
  }

  return (
    <PortfolioShell>
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <ProjectDetailContent project={project} />
      </main>
      <SiteFooter variant="light" />
    </PortfolioShell>
  )
}
