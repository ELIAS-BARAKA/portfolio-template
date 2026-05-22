import Image from "next/image"

import { portfolioAsset } from "./assets"

/** LinkedIn glyph for header / dark footer (light icon variant for dark backgrounds). */
export function NavLinkedInIcon({ inverted }: { inverted?: boolean }) {
  const src = inverted
    ? portfolioAsset.linkedinLight
    : portfolioAsset.linkedinDark

  return (
    <span className="relative ml-2 inline-block size-4 shrink-0">
      <Image
        alt=""
        aria-hidden
        src={src}
        width={16}
        height={16}
        className="object-contain"
        unoptimized
      />
    </span>
  )
}

/** Small external-arrow icon (email/GitHub/footer). */
export function ExternalLinkGlyph() {
  return (
    <span className="relative ml-2 inline-block size-4 shrink-0">
      <Image
        alt=""
        aria-hidden
        src={portfolioAsset.externalIcon}
        width={16}
        height={16}
        className="object-contain"
        unoptimized
      />
    </span>
  )
}
