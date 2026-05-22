import { PortfolioShell } from "@/components/portfolio/portfolio-shell"
import { ProjectsContent } from "@/components/portfolio/projects-content"
import { SiteFooter } from "@/components/portfolio/site-footer"
import { SiteHeader } from "@/components/portfolio/site-header"

export default function ProjectsPage() {
  return (
    <PortfolioShell>
      <SiteHeader />
      <main>
        <ProjectsContent />
      </main>
      <SiteFooter variant="light" />
    </PortfolioShell>
  )
}
