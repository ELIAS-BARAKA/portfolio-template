import Link from "next/link"

/** Card backgrounds differ slightly between the home teaser grid (`#f8f8f8`) and the dedicated Projects screen (`#f4f4f4`). */
const cardTone = {
  home: "bg-[#f8f8f8]",
  projects: "bg-[#f4f4f4]",
} as const

export type PortfolioProjectCardTone = keyof typeof cardTone

export type PortfolioProjectCardProps = {
  title: string
  description: string
  tone?: PortfolioProjectCardTone
  /** When set, the whole card is a link (projects page behaves as tappable tiles in Figma). */
  href?: string
}

export function PortfolioProjectCard({
  title,
  description,
  tone = "home",
  href,
}: PortfolioProjectCardProps) {
  const base = `${cardTone[tone]} flex h-full flex-col gap-[17px] rounded-[15px] p-5`
  const linkExtras = href
    ? "cursor-pointer transition-opacity hover:opacity-95"
    : ""
  const cls = `${base} ${linkExtras}`.trim()

  const body = (
    <>
      <div
        aria-hidden
        className="h-[clamp(240px,40vw,433px)] w-full shrink-0 rounded-[15px] bg-[#d9d9d9] sm:h-[433px]"
      />
      <h3 className="font-[family-name:var(--font-display)] text-[clamp(22px,4vw,32px)] leading-[38px] font-bold text-black">
        {title}
      </h3>
      <p className="font-[family-name:var(--font-serif)] text-[clamp(17px,2.5vw,20px)] leading-normal font-medium text-black">
        {description}
      </p>
    </>
  )

  if (href) {
    return (
      <Link
        href={href}
        className={`focus-visible:ring-[#044bd9]/40 ${cls} block focus-visible:ring-2 focus-visible:outline-none`}
      >
        {body}
      </Link>
    )
  }

  return <article className={cls}>{body}</article>
}
