"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { ExternalLinkGlyph, NavLinkedInIcon } from "./portfolio-icons"
import { isProjectsRoute } from "@/lib/portfolio-projects"

type FooterVariant = "dark" | "light"

export function SiteFooter({
  variant = "dark",
}: {
  /** Home: dark lime gradient. About & Projects: light gray→lime gradient. */
  variant?: FooterVariant
}) {
  const pathname = usePathname()
  const isLight = variant === "light"
  const projectsNavActive = isProjectsRoute(pathname)
  const aboutNavActive = pathname === "/about"

  const connectCls = `font-[family-name:var(--font-display)] text-[clamp(52px,10vw,128px)] font-normal leading-none tracking-tight lg:whitespace-nowrap lg:leading-none ${
    isLight ? "text-black" : "text-white"
  }`

  return (
    <footer className="relative left-1/2 mt-auto w-screen max-w-none shrink-0 -translate-x-1/2">
      <div
        className="rounded-t-xl px-6 pt-14 pb-12 sm:px-10 lg:rounded-none lg:px-[80px] lg:pt-24 lg:pb-16"
        style={{
          backgroundImage: isLight
            ? "linear-gradient(117deg, rgb(244, 244, 244) 69%, rgb(224, 242, 87) 99%)"
            : "linear-gradient(114deg, rgb(0, 0, 0) 69%, rgb(224, 242, 87) 99%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1280px]">
          {!isLight && (
            <hr className="mt-[-8px] mb-10 h-px border-0 bg-white/25 lg:hidden" />
          )}

          {!isLight && (
            <p className="font-[family-name:var(--font-display)] text-base leading-normal font-semibold tracking-normal text-[#e0e0e0] uppercase">
              Discover
            </p>
          )}

          <div
            className={`flex flex-wrap gap-x-[clamp(1rem,8vw,4rem)] gap-y-2 ${isLight ? "" : "mt-5"}`}
          >
            <Link
              href="/"
              className={`rounded-sm py-1 font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)] leading-4 ${
                isLight
                  ? "font-normal text-black"
                  : "font-normal text-[#e0f257]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/projects"
              className={`rounded-sm py-1 font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)] leading-4 ${isLight ? (projectsNavActive ? "font-bold text-[#044bd9]" : "font-normal text-black") : "font-normal text-white"}`}
            >
              Projects
            </Link>
            <Link
              href="/about"
              className={`rounded-sm py-1 font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)] leading-4 ${isLight ? (aboutNavActive ? "font-bold text-[#044bd9]" : "font-normal text-black") : "font-normal text-white"}`}
            >
              About Me
            </Link>
          </div>

          <div className="mt-24">
            <p className={connectCls}>Let&apos;s Connect</p>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-[clamp(1.5rem,6vw,3rem)] gap-y-3">
            <a
              href="mailto:hello@example.com"
              className={`inline-flex items-center font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)] leading-4 font-normal ${isLight ? "text-black" : "text-white"}`}
            >
              Email Me <ExternalLinkGlyph />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)] leading-4 font-normal ${isLight ? "text-black" : "text-white"}`}
            >
              LinkedIn{" "}
              {isLight ? <NavLinkedInIcon /> : <NavLinkedInIcon inverted />}
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center font-[family-name:var(--font-display)] text-[clamp(17px,2vw,20px)] leading-4 font-normal ${isLight ? "text-black" : "text-white"}`}
            >
              GitHub <ExternalLinkGlyph />
            </a>
          </div>

          <hr
            className={`my-14 h-px border-0 ${isLight ? "bg-black/15" : "bg-white/25"}`}
          />

          <p
            className={`text-center font-[family-name:var(--font-sans-ui)] text-[clamp(14px,1.8vw,18px)] leading-normal font-normal lg:text-[18px] ${isLight ? "text-black" : "text-white"}`}
          >
            Copyright © 2026 John Doe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
