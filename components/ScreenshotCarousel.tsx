"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { ProjectScreenshot } from "@/types/project"
import { getImageSrc } from "@/lib/utils"

type Locale = "en" | "es"

const copy = {
  en: { photo: "Photo", show: "Show photo" },
  es: { photo: "Foto", show: "Mostrar foto" },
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

  // Global photo size: every main screenshot, in every variant, occupies the
  // same 16/10 box. object-contain keeps portrait shots undistorted on the
  // neutral background instead of cropping or stretching them.
  const imgClass = "aspect-[16/10] w-full bg-muted object-contain object-center"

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
          <span className="shrink-0 font-mono text-xs">
            <span aria-label={`${labels.photo} ${index + 1} / ${total}`} className="tabular-nums text-muted-foreground">
              {index + 1}/{total}
            </span>
          </span>
        ) : null}
      </figcaption>
      {multi ? (
        <div className="flex justify-center gap-2 overflow-x-auto border-t border-border bg-background/60 px-2 py-2" role="tablist" aria-label={label}>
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
                className="aspect-[16/10] w-20 bg-muted object-contain object-center"
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </button>
          ))}
        </div>
      ) : variant === "featured" ? (
        <div aria-hidden="true" className="flex justify-center gap-2 border-t border-border bg-background/60 px-2 py-2">
          <span className="block aspect-[16/10] w-20 border-2 border-transparent" />
        </div>
      ) : null}
    </figure>
  )
}
