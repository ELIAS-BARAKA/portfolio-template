import Link from "next/link"

import type { PortfolioProject } from "@/lib/portfolio-projects"
import {
  CASE_STUDY_DEFAULT_BODY,
  CASE_STUDY_DEFAULT_INTRO,
  nextProjectSlug,
  prevProjectSlug,
  projectHref,
} from "@/lib/portfolio-projects"

function MediaPlaceholder({ label }: { label: string }) {
  return (
    <figure
      aria-label={label}
      className="relative mx-auto w-full max-w-[1210px] overflow-hidden rounded-[15px] bg-[#fafafa]"
    >
      <div className="flex min-h-[min(625px,70vw)] items-center justify-center px-8 py-16 sm:min-h-[500px] lg:h-[625px] lg:min-h-[625px]">
        <figcaption className="text-center font-[family-name:var(--font-sans-ui)] text-[15px] tracking-widest text-[#b0b0b0] uppercase">
          {label}
        </figcaption>
      </div>
    </figure>
  )
}

function CaseStudyNav({ project }: { project: PortfolioProject }) {
  const prev = prevProjectSlug(project.slug)
  const next = nextProjectSlug(project.slug)
  const linkCls =
    "font-[family-name:var(--font-display)] text-[clamp(15px,1.8vw,17px)] font-medium leading-4"

  return (
    <nav
      aria-label="Case study pagination"
      className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-black/10 pt-10 pb-6"
    >
      <Link
        href="/projects"
        className={`${linkCls} text-black underline decoration-black/25 underline-offset-[6px] hover:text-[#044bd9] hover:decoration-[#044bd9]/35`}
      >
        All projects
      </Link>
      <div className="flex flex-wrap gap-6">
        <Link
          href={projectHref(prev)}
          rel="prev"
          className={`${linkCls} text-[#044bd9]`}
        >
          ← Previous case study
        </Link>
        <Link
          href={projectHref(next)}
          rel="next"
          className={`${linkCls} text-[#044bd9]`}
        >
          Next case study →
        </Link>
      </div>
    </nav>
  )
}

/** Case study layout for Figma `[node-id=2531:263]` — stacked hero, body, twin media blocks, body, third media block. */
export function ProjectDetailContent({
  project,
}: {
  project: PortfolioProject
}) {
  const heroLine1 = project.detailHeroLine1 ?? project.title
  const heroLine2 = project.detailHeroLine2
  const intro = project.detailIntro ?? CASE_STUDY_DEFAULT_INTRO
  const body = project.detailBody ?? CASE_STUDY_DEFAULT_BODY

  return (
    <article className="flex flex-col px-6 pt-10 pb-20 sm:px-10 lg:px-[80px] lg:pt-[127px]">
      <header className="mx-auto flex w-full max-w-[1210px] flex-col gap-10">
        <p className="font-[family-name:var(--font-sans-ui)] text-sm text-[#7d7d7d]">
          <Link
            href="/projects"
            className="font-[family-name:var(--font-display)] font-medium text-[#044bd9] decoration-[#044bd9]/30 underline-offset-[5px] hover:underline"
          >
            Projects
          </Link>
          <span aria-hidden className="mx-2 text-black/30">
            /
          </span>
          <span className="font-[family-name:var(--font-display)] text-black">
            {project.title}
          </span>
        </p>

        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,40px)] leading-tight font-semibold tracking-normal text-black">
          <span className="block">{heroLine1}</span>
          {heroLine2 ? <span className="mt-2 block">{heroLine2}</span> : null}
        </h1>
      </header>

      <p className="mx-auto mt-16 w-full max-w-[1120px] font-[family-name:var(--font-serif)] text-[clamp(17px,2.2vw,24px)] leading-normal font-normal text-black lg:leading-normal">
        {intro}
      </p>

      <div className="mx-auto mt-16 flex w-full max-w-[1210px] flex-col gap-16 lg:mt-24 lg:gap-24">
        <MediaPlaceholder label="Project visuals — primary" />

        <MediaPlaceholder label="Project visuals — extended" />

        <p className="w-full max-w-[1120px] font-[family-name:var(--font-serif)] text-[clamp(17px,2.2vw,24px)] leading-normal font-normal text-black lg:leading-normal">
          {body}
        </p>

        <MediaPlaceholder label="Project visuals — finale" />
      </div>

      <div className="mx-auto mt-16 w-full max-w-[1210px] lg:mt-20">
        <CaseStudyNav project={project} />
      </div>
    </article>
  )
}
