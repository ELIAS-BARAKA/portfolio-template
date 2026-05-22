export type PortfolioProject = {
  slug: string
  title: string
  description: string
  /** Featured row on the home teaser and on `/projects` Featured section */
  featured: boolean
  /** Case-study hero line 1 (`<h1>`); defaults to `title`. */
  detailHeroLine1?: string
  /** Optional second stacked line under the hero title (matches Figma `2531:263`). */
  detailHeroLine2?: string
  /** Long intro under the title */
  detailIntro?: string
  /** Paragraph between the second and third media blocks */
  detailBody?: string
}

/** Default case-study paragraphs from frame `2531:263`. */
export const CASE_STUDY_DEFAULT_INTRO = `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`

export const CASE_STUDY_DEFAULT_BODY = `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`

const description =
  "Take a look at some of my work! Take a look at some of my work! look at some of my work"

/** Single source of truth for project tiles and detail URLs (`/projects/[slug]`). */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "project-01",
    title: "Project 01",
    description,
    featured: true,
    detailHeroLine1: "The Title of the Project",
    detailHeroLine2: "Goes HERE",
  },
  {
    slug: "project-02",
    title: "Project 02",
    description,
    featured: true,
    detailHeroLine2: "Design & prototyping",
  },
  {
    slug: "project-03",
    title: "Project 03",
    description,
    featured: true,
    detailHeroLine2: "Stakeholder alignment",
  },
  {
    slug: "project-04",
    title: "Project 04",
    description,
    featured: true,
    detailHeroLine2: "Growth & experimentation",
  },
  {
    slug: "project-05",
    title: "Project 05",
    description,
    featured: false,
    detailHeroLine2: "Internal tooling",
  },
  {
    slug: "project-06",
    title: "Project 06",
    description,
    featured: false,
    detailHeroLine2: "Insights & rollout",
  },
]

export const portfolioProjectSlugs = portfolioProjects.map((p) => p.slug)

export function getFeaturedProjects(): PortfolioProject[] {
  return portfolioProjects.filter((p) => p.featured)
}

export function getOtherProjects(): PortfolioProject[] {
  return portfolioProjects.filter((p) => !p.featured)
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug)
}

export function projectHref(slug: string): `/projects/${string}` {
  return `/projects/${slug}`
}

/** Circular “next” nav between case studies — order matches `portfolioProjects`. */
export function nextProjectSlug(slug: string): string {
  const idx = portfolioProjectSlugs.indexOf(slug)
  if (idx === -1) {
    return portfolioProjectSlugs[0]!
  }
  return portfolioProjectSlugs[(idx + 1) % portfolioProjectSlugs.length]!
}

export function prevProjectSlug(slug: string): string {
  const idx = portfolioProjectSlugs.indexOf(slug)
  if (idx === -1) {
    return portfolioProjectSlugs[0]!
  }
  return portfolioProjectSlugs[
    (idx - 1 + portfolioProjectSlugs.length) % portfolioProjectSlugs.length
  ]!
}

/** Used for header/footer “Projects” active state on the index and every case study route. */
export function isProjectsRoute(pathname: string): boolean {
  return pathname === "/projects" || pathname.startsWith("/projects/")
}
