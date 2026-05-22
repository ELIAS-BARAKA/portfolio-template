import type { ReactNode } from "react"

/** Intro copy from Figma frame About Me (`2529:179`) — replace with real bio when ready */
const ABOUT_INTRO = [
  `Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.`,
  `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).`,
] as const

type CvTimelineItem = {
  dates: ReactNode
  title: string
}

function CvDividerRow({ item }: { item: CvTimelineItem }) {
  return (
    <li className="grid grid-cols-1 gap-3 border-t border-black/15 pt-5 pb-1 sm:grid-cols-[minmax(140px,220px)_minmax(0,1fr)] sm:gap-12 sm:pt-7">
      <div className="font-[family-name:var(--font-serif)] text-[clamp(18px,2.2vw,24px)] leading-normal font-normal text-black">
        {item.dates}
      </div>
      <p className="font-[family-name:var(--font-serif)] text-[clamp(18px,2.2vw,24px)] leading-normal font-normal text-black">
        {item.title}
      </p>
    </li>
  )
}

function CvSection({
  title,
  items,
  className,
}: {
  title: string
  items: CvTimelineItem[]
  /** First block after CV title — adds top spacing from main heading */
  className?: string
}) {
  return (
    <section className={className}>
      <h3 className="font-[family-name:var(--font-display)] text-[clamp(26px,3.5vw,32px)] leading-normal font-bold text-black">
        {title}
      </h3>
      <ul className="mt-8">
        {items.map((row, i) => (
          <CvDividerRow key={i} item={row} />
        ))}
      </ul>
    </section>
  )
}

/** Placeholder timeline rows reflecting the Figma structure (duplicate lines preserved as in design file). */
const educationItems: CvTimelineItem[] = [
  { dates: "2024", title: "MS in Artificial Intelligence" },
  { dates: "2024", title: "MS in Artificial Intelligence" },
]

const experienceItems: CvTimelineItem[] = [
  {
    dates: (
      <>
        <span>2024</span>
      </>
    ),
    title: "MS in Artificial Intelligence",
  },
  {
    dates: (
      <span className="flex flex-wrap items-baseline gap-2 whitespace-nowrap">
        <span>2024</span>
        <span className="text-black/35" aria-hidden>
          –
        </span>
        <span>2024</span>
      </span>
    ),
    title: "MS in Artificial Intelligence",
  },
  {
    dates: (
      <>
        <span>2024</span>
      </>
    ),
    title: "MS in Artificial Intelligence",
  },
  {
    dates: (
      <span className="flex flex-wrap items-baseline gap-2 whitespace-nowrap">
        <span>2024</span>
        <span className="text-black/35" aria-hidden>
          –
        </span>
        <span>2024</span>
      </span>
    ),
    title: "MS in Artificial Intelligence",
  },
  {
    dates: (
      <>
        <span>2024</span>
      </>
    ),
    title: "MS in Artificial Intelligence",
  },
  {
    dates: (
      <span className="flex flex-wrap items-baseline gap-2 whitespace-nowrap">
        <span>2024</span>
        <span className="text-black/35" aria-hidden>
          –
        </span>
        <span>2024</span>
      </span>
    ),
    title: "MS in Artificial Intelligence",
  },
]

const publicationsItems: CvTimelineItem[] = [
  { dates: "2024", title: "MS in Artificial Intelligence" },
  { dates: "2024", title: "MS in Artificial Intelligence" },
]

export function AboutContent() {
  return (
    <div className="flex flex-col gap-8 px-6 pt-8 pb-24 sm:px-10 lg:gap-10 lg:px-[35px] lg:pt-[107px]">
      <article className="mx-auto w-full max-w-[1210px] rounded-[15px] bg-[#fafafa] px-6 py-10 sm:px-10 sm:py-14 lg:flex lg:min-h-0 lg:gap-[52px] lg:px-[45px] lg:py-[40px]">
        <div
          aria-hidden
          className="mx-auto h-[min(289px,45vw)] w-full max-w-[319px] shrink-0 rounded-[15px] bg-[#7d7d7d] lg:mx-0 lg:h-[289px] lg:w-[319px]"
        />

        <div className="mt-10 space-y-6 lg:mt-0 lg:flex-1 lg:pt-[10px]">
          {ABOUT_INTRO.map((para) => (
            <p
              key={para.slice(0, 48)}
              className="font-[family-name:var(--font-serif)] text-[clamp(17px,2vw,24px)] leading-normal font-normal text-black lg:max-w-[721px]"
            >
              {para}
            </p>
          ))}
        </div>
      </article>

      <section className="mx-auto w-full max-w-[1210px] rounded-[15px] bg-[#fafafa] px-6 py-12 sm:px-10 sm:py-14 lg:px-[45px] lg:pt-[54px] lg:pb-[80px]">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(26px,3.8vw,40px)] leading-normal font-bold text-black lg:leading-[40px]">
          Curriculum Vitae (CV)
        </h2>

        <CvSection
          title="Education"
          items={educationItems}
          className="mt-12 lg:mt-14"
        />
        <CvSection
          title="Experience"
          items={experienceItems}
          className="mt-14 lg:mt-16"
        />
        <CvSection
          title="Publications"
          items={publicationsItems}
          className="mt-14 lg:mt-16"
        />
      </section>
    </div>
  )
}
