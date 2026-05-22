import type { PortfolioProject } from "@/lib/portfolio-projects"
import {
  getFeaturedProjects,
  getOtherProjects,
  projectHref,
} from "@/lib/portfolio-projects"

import { PortfolioProjectCard } from "./portfolio-project-card"

function ProjectsSectionGrid({
  slug,
  heading,
  colsClass,
  items,
}: {
  slug: string
  heading: string
  colsClass: string
  items: PortfolioProject[]
}) {
  return (
    <section
      aria-labelledby={`projects-section-${slug}`}
      className="mx-auto w-full max-w-[1210px] rounded-[15px] bg-[#fafafa] px-5 py-12 sm:px-8 lg:py-14"
    >
      <h2
        id={`projects-section-${slug}`}
        className="text-center font-[family-name:var(--font-display)] text-[clamp(26px,3.8vw,36px)] leading-normal font-semibold text-black"
      >
        {heading}
      </h2>
      <div
        className={`mt-10 grid gap-x-14 gap-y-14 md:gap-y-16 lg:gap-y-[42px] ${colsClass}`}
      >
        {items.map((project) => (
          <PortfolioProjectCard
            key={project.slug}
            title={project.title}
            description={project.description}
            tone="projects"
            href={projectHref(project.slug)}
          />
        ))}
      </div>
    </section>
  )
}

/** Page body for `[node-id=2531-173]` — Projects overview with Featured (2×2) and Others (two-up). */
export function ProjectsContent() {
  return (
    <div className="flex flex-col gap-14 px-6 pt-10 pb-24 sm:px-10 lg:gap-16 lg:px-[36px] lg:pt-[127px]">
      <header>
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(26px,4vw,40px)] leading-normal font-semibold tracking-normal text-black lg:leading-none">
          Projects
        </h1>
      </header>

      <div className="flex flex-col gap-14 lg:gap-24">
        <ProjectsSectionGrid
          slug="featured"
          heading="Featured"
          colsClass="grid-cols-1 lg:grid-cols-2"
          items={getFeaturedProjects()}
        />

        <ProjectsSectionGrid
          slug="others"
          heading="Others"
          colsClass="grid-cols-1 lg:grid-cols-2"
          items={getOtherProjects()}
        />
      </div>
    </div>
  )
}
