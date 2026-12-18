"use client"

import { useCallback, useRef, useState } from "react"

import type { ProjectScreenshot } from "@/types/project"
import { getImageSrc } from "@/lib/utils"

type Locale = "en" | "es"

const copy = {
  en: { prev: "prev", next: "next", prevLabel: "Previous photo", nextLabel: "Next photo", photo: "Photo" },
  es: { prev: "ant", next: "sig", prevLabel: "Foto anterior", nextLabel: "Foto siguiente", photo: "Foto" },
} as const

export default function ScreenshotCarousel({
  screenshots,
  locale,
  label,
  variant = "detail",
  footerRight,
}: {
  screenshots: ProjectScreenshot[]
  locale: Locale
  label: string
  variant?: "detail" | "preview" | "featured"
  footerRight?: string
}) {
  const [index, setIndex] = useState(0)
  const touchX = useRef<number | null>(null)
  const total = screenshots.length
  const labels = copy[locale]

  const go = useCallback(
    (delta: number) => setIndex((i) => (i + delta + total) % total),
    [total],
  )

  if (!total) return null
  const shot = screenshots[index]
  const multi = total > 1

  const imgClass =
    variant === "featured"
      ? "h-48 w-full object-cover object-top sm:h-56"
      : variant === "preview"
        ? "aspect-[16/10] w-full object-cover object-top"
        : "w-full bg-muted"

  return (
    <figure
      className={
        variant === "featured"
          ? "border-b border-border"
          : "shot-frame max-w-[720px]"
      }
      role={multi ? "group" : undefined}
      aria-roledescription={multi ? "carousel" : undefined}
      aria-label={multi ? label : undefined}
      tabIndex={multi ? 0 : undefined}
      onKeyDown={
        multi
          ? (e) => {
              if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
              if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
            }
          : undefined
      }
      onTouchStart={multi ? (e) => { touchX.current = e.touches[0].clientX } : undefined}
      onTouchEnd={
        multi
          ? (e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              touchX.current = null
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
            }
          : undefined
      }
    >
      <div className="overflow-hidden" aria-live={multi ? "polite" : undefined}>
        <img
          key={shot.src}
          src={getImageSrc(shot.src)}
          alt={shot.alt}
          className={`${imgClass} motion-safe:transition-opacity motion-safe:duration-200`}
          loading={variant === "preview" ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      </div>
      <figcaption className="shot-caption">
        <span className="min-w-0">
          {shot.caption ?? label}
          {footerRight ? (
            <span className="text-muted-foreground/70"> · {footerRight}</span>
          ) : variant === "detail" ? (
            <span className="text-muted-foreground/70"> · {shot.src.split("/").pop()}</span>
          ) : null}
        </span>
        {multi ? (
          <span className="flex shrink-0 items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={labels.prevLabel}
              className="term-link px-1 py-1"
            >
              [&lt; {labels.prev}]
            </button>
            <span aria-label={`${labels.photo} ${index + 1} / ${total}`} className="tabular-nums text-muted-foreground">
              {index + 1}/{total}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={labels.nextLabel}
              className="term-link px-1 py-1"
            >
              [{labels.next} &gt;]
            </button>
          </span>
        ) : null}
      </figcaption>
    </figure>
  )
}
