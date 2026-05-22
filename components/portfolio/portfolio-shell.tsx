import type { ReactNode } from "react"

/** Max-width canvas + typography tokens used across portfolio pages */
export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh overflow-x-clip bg-white text-black antialiased [--font-display:var(--font-portfolio-display)] [--font-sans-ui:var(--font-portfolio-sans)] [--font-serif:var(--font-portfolio-serif)]">
      <div className="mx-auto flex min-h-svh max-w-[1280px] flex-col">
        {children}
      </div>
    </div>
  )
}
