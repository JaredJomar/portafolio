"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { ProjectScreenshot } from "@/types/project"
import { getImageSrc } from "@/lib/utils"

type Locale = "en" | "es"

const copy = {
  en: { prev: "prev", next: "next", prevLabel: "Previous photo", nextLabel: "Next photo", photo: "Photo", show: "Show photo" },
  es: { prev: "ant", next: "sig", prevLabel: "Foto anterior", nextLabel: "Foto siguiente", photo: "Foto", show: "Mostrar foto" },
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
  const [hoverPaused, setHoverPaused] = useState(false)
  const [focusPaused, setFocusPaused] = useState(false)
  const [touchPaused, setTouchPaused] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const touchX = useRef<number | null>(null)
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const total = screenshots.length
  const labels = copy[locale]
  const multi = total > 1
  const paused = hoverPaused || focusPaused || touchPaused || hidden || reducedMotion

  const go = useCallback(
    (delta: number) => setIndex((i) => (i + delta + total) % total),
    [total],
  )

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMq = () => setReducedMotion(mq.matches)
    onMq()
    mq.addEventListener("change", onMq)
    const onVis = () => setHidden(document.hidden)
    onVis()
    document.addEventListener("visibilitychange", onVis)
    return () => {
      mq.removeEventListener("change", onMq)
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  // Auto-rotate every 4s; index in deps resets the timer on any manual change.
  useEffect(() => {
    if (!multi || paused) return
    const id = setTimeout(() => go(1), 4000)
    return () => clearTimeout(id)
  }, [multi, paused, index, go])

  useEffect(() => () => { if (touchTimer.current) clearTimeout(touchTimer.current) }, [])

  if (!total) return null
  const shot = screenshots[index]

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
      onMouseEnter={multi ? () => setHoverPaused(true) : undefined}
      onMouseLeave={multi ? () => setHoverPaused(false) : undefined}
      onFocus={multi ? () => setFocusPaused(true) : undefined}
      onBlur={
        multi
          ? (e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusPaused(false) }
          : undefined
      }
      onKeyDown={
        multi
          ? (e) => {
              if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
              if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
            }
          : undefined
      }
      onTouchStart={
        multi
          ? (e) => {
              touchX.current = e.touches[0].clientX
              setTouchPaused(true)
              if (touchTimer.current) clearTimeout(touchTimer.current)
            }
          : undefined
      }
      onTouchEnd={
        multi
          ? (e) => {
              if (touchX.current !== null) {
                const dx = e.changedTouches[0].clientX - touchX.current
                touchX.current = null
                if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
              }
              touchTimer.current = setTimeout(() => setTouchPaused(false), 8000)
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
      {multi ? (
        <div className="flex gap-2 overflow-x-auto border-t border-border bg-background/60 px-2 py-2" role="tablist" aria-label={label}>
          {screenshots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`${labels.show} ${i + 1} / ${total}: ${s.caption ?? s.alt}`}
              onClick={() => setIndex(i)}
              className={`shrink-0 overflow-hidden border-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                i === index
                  ? "border-primary opacity-100"
                  : "border-border opacity-50 hover:opacity-90"
              }`}
            >
              <img
                src={getImageSrc(s.src)}
                alt=""
                aria-hidden="true"
                className="h-12 w-20 object-cover object-top"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </button>
          ))}
        </div>
      ) : null}
    </figure>
  )
}
