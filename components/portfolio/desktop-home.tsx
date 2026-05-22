import type { ReactNode } from "react"
import Link from "next/link"

import { PortfolioShell } from "@/components/portfolio/portfolio-shell"
import { PortfolioProjectCard } from "@/components/portfolio/portfolio-project-card"
import { SiteFooter } from "@/components/portfolio/site-footer"
import { SiteHeader } from "@/components/portfolio/site-header"
import {
  getFeaturedProjects,
  projectHref,
  type PortfolioProject,
} from "@/lib/portfolio-projects"

function PrimaryButton({
  href,
  children,
}: {
  href?: string
  children: ReactNode
}) {
  const className =
    "inline-flex shrink-0 items-center rounded-[5px] bg-[#044bd9] px-10 py-5 font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)] font-medium leading-4 tracking-normal text-white"

  if (href) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    )
  }

  return (
    <button type="button" className={className}>
      {children}
    </button>
  )
}

function ProjectCard(props: PortfolioProject) {
  const { slug, title, description } = props
  return (
    <PortfolioProjectCard
      title={title}
      description={description}
      tone="home"
      href={projectHref(slug)}
    />
  )
}

export function DesktopHome() {
  return (
    <PortfolioShell>
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        <section
          aria-labelledby="hero-heading"
          className="px-6 pt-10 pb-10 sm:px-10 lg:px-[80px]"
        >
          <div className="mx-auto grid w-full max-w-[1120px] gap-x-12 gap-y-8 lg:auto-rows-fr lg:grid-cols-[minmax(0,1fr)_minmax(280px,507px)] lg:items-stretch">
            <div
              className="flex min-h-[400px] flex-col justify-between rounded-[15px] p-8 pb-10 lg:min-h-[459px] lg:p-11"
              style={{
                backgroundImage:
                  "linear-gradient(112deg, rgb(250, 250, 250) 40%, rgb(224, 242, 87) 99%)",
              }}
            >
              <div className="max-w-xl">
                <h1
                  id="hero-heading"
                  className="font-[family-name:var(--font-display)] text-[clamp(26px,4vw,36px)] leading-tight font-semibold text-black"
                >
                  Hello, I am John Doe, a Product Manager
                </h1>
                <div
                  id="about"
                  className="mt-6 border-0 bg-transparent text-[#7d7d7d]"
                >
                  <p className="font-[family-name:var(--font-sans-ui)] text-[clamp(17px,2vw,22px)] leading-relaxed lg:text-[24px]">
                    <span className="font-[family-name:var(--font-serif)] font-normal">
                      {"I'm a passionate "}
                    </span>
                    <span className="font-[family-name:var(--font-serif)] font-semibold text-black">
                      Product Manager
                    </span>
                    <span className="font-[family-name:var(--font-serif)] font-normal">
                      {
                        " who enjoys working with data to uncover valuable insights that inform business decision-making."
                      }
                    </span>
                  </p>
                </div>
              </div>
              <div className="mt-12 lg:mt-16">
                <PrimaryButton href="/about">More About Me</PrimaryButton>
              </div>
            </div>

            <div
              aria-label="Portrait placeholder"
              role="presentation"
              className="hidden min-h-[280px] w-full shrink-0 rounded-[15px] bg-[#7d7d7d] lg:block lg:min-h-[459px]"
            />
          </div>
          <div
            className="mx-auto mt-8 h-[min(55vw,400px)] w-full max-w-[1120px] rounded-[15px] bg-[#7d7d7d] lg:hidden"
            aria-hidden
          />
        </section>

        <section
          aria-labelledby="projects-heading"
          id="projects"
          className="px-6 pt-12 pb-16 sm:px-10 lg:px-[80px] lg:pb-36"
        >
          <div className="mx-auto w-full max-w-[1120px] rounded-[15px] bg-[#fafafa] px-5 py-14 sm:py-16">
            <h2
              id="projects-heading"
              className="text-center font-[family-name:var(--font-display)] text-[clamp(28px,4vw,40px)] leading-normal font-bold tracking-normal text-black uppercase"
            >
              Featured Projects
            </h2>
            <p className="mt-6 text-center">
              <Link
                href="/projects"
                className="font-[family-name:var(--font-display)] text-[clamp(15px,1.8vw,18px)] font-medium text-[#044bd9] decoration-[#044bd9]/35 underline-offset-[6px] hover:underline"
              >
                Browse all projects
              </Link>
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-14 gap-y-14 md:gap-y-16 lg:grid-cols-2 lg:gap-y-[42px]">
              {getFeaturedProjects().map((p) => (
                <ProjectCard key={p.slug} {...p} />
              ))}
            </div>

            <div className="mt-24 flex justify-start">
              <PrimaryButton href="/projects">Explore More</PrimaryButton>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="dark" />
    </PortfolioShell>
  )
}
