"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { SOCIAL_LINKS } from "@/lib/site"

export default function Footer() {
  const pathname = usePathname()
  const isSpanish = pathname.startsWith("/es")
  const localeHome = isSpanish ? "/es" : "/en"

  const copy = {
    home: isSpanish ? "inicio" : "home",
    projects: isSpanish ? "proyectos" : "projects",
    skills: isSpanish ? "capacidades" : "capabilities",
    contact: isSpanish ? "contacto" : "contact",
    builtWith: isSpanish
      ? "Hecho con Next.js y Tailwind CSS."
      : "Built with Next.js and Tailwind CSS.",
    copyright: isSpanish
      ? `© ${new Date().getFullYear()} Jared Cruz. Portafolio bilingüe.`
      : `© ${new Date().getFullYear()} Jared Cruz. Bilingual portfolio.`,
  }

  const linkClass =
    "py-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"

  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-mono text-sm font-semibold">
              <span className="text-primary">~/</span>jared-cruz
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              {copy.copyright}
            </p>
            <p className="mt-1 font-mono text-xs text-muted-foreground/70">
              {copy.builtWith}
            </p>
            <p className="mt-4 font-mono text-xs text-muted-foreground/50" aria-hidden="true">
              <span className="text-primary">$</span> exit 0
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            <Link href={localeHome} className={linkClass}>
              [{copy.home}]
            </Link>
            <Link href={`${localeHome}/projects`} className={linkClass}>
              [{copy.projects}]
            </Link>
            <Link href={`${localeHome}#skills`} className={linkClass}>
              [{copy.skills}]
            </Link>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className={linkClass}>
              [github]
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
              [linkedin]
            </a>
            <a href={SOCIAL_LINKS.email} className={linkClass}>
              [{copy.contact}]
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
