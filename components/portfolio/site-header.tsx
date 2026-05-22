"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { NavLinkedInIcon } from "./portfolio-icons"
import { isProjectsRoute } from "@/lib/portfolio-projects"

const navLabel = `font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)]`

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isAbout = pathname === "/about"
  const projectsActive = isProjectsRoute(pathname)

  const linkNeutral = `${navLabel} rounded-sm p-[5px] font-normal leading-4 text-black`
  const linkActiveHome = `${navLabel} rounded-sm p-[5px] font-semibold leading-4 text-[#044bd9]`
  const linkActiveAccent = `${navLabel} rounded-sm p-[5px] font-bold leading-4 text-[#044bd9]`

  return (
    <header className="border-b border-[#d9d9d9] bg-white px-6 py-[15px] sm:px-10 lg:px-[80px]">
      <nav
        aria-label="Primary"
        className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4"
      >
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-[clamp(18px,2.5vw,24px)] leading-4 font-bold text-black"
        >
          John Doe
        </Link>
        <div className="flex flex-wrap items-center gap-x-[clamp(14px,2vw,30px)] gap-y-2">
          <Link href="/" className={isHome ? linkActiveHome : linkNeutral}>
            Home
          </Link>
          <Link
            href="/projects"
            className={projectsActive ? linkActiveAccent : linkNeutral}
          >
            Projects
          </Link>
          <Link
            href="/about"
            className={isAbout ? linkActiveAccent : linkNeutral}
          >
            About Me
          </Link>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkNeutral} inline-flex items-center`}
          >
            LinkedIn
            <NavLinkedInIcon />
          </a>
        </div>
      </nav>
    </header>
  )
}
