import { AboutContent } from "@/components/portfolio/about-content"
import { PortfolioShell } from "@/components/portfolio/portfolio-shell"
import { SiteFooter } from "@/components/portfolio/site-footer"
import { SiteHeader } from "@/components/portfolio/site-header"

export default function AboutPage() {
  return (
    <PortfolioShell>
      <SiteHeader />
      <main>
        <AboutContent />
      </main>
      <SiteFooter variant="light" />
    </PortfolioShell>
  )
}
