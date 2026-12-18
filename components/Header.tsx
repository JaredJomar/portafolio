"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

import LanguageSwitcher from "@/components/LanguageSwitcher"
import { SOCIAL_LINKS } from "@/lib/site"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const isSpanish = pathname.startsWith("/es")
  const localeHome = isSpanish ? "/es" : "/en"

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between">
          <Link href={localeHome} className="font-mono text-sm font-semibold">
            <span className="text-primary">~/</span>jared-cruz
            <span className="text-muted-foreground"> $</span>
          </Link>
          <div className="hidden items-center gap-6 md:flex">
            <NavItems isSpanish={isSpanish} />
            <LanguageSwitcher />
          </div>
          <button
            className="-mr-2 p-3 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isSpanish ? "Abrir menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {isMenuOpen && (
        <nav aria-label={isSpanish ? "Menu" : "Menu"} className="flex flex-col border-b border-border bg-background px-4 py-2 md:hidden">
          <NavItems isSpanish={isSpanish} />
          <LanguageSwitcher className="self-start py-2" />
        </nav>
      )}
    </header>
  )
}

function NavItems({ isSpanish }: { isSpanish: boolean }) {
  const localeHome = isSpanish ? "/es" : "/en"
  const items = [
    { href: localeHome, label: isSpanish ? "inicio" : "home", external: false },
    { href: `${localeHome}/projects`, label: isSpanish ? "proyectos" : "projects", external: false },
    { href: `${localeHome}#skills`, label: isSpanish ? "capacidades" : "capabilities", external: false },
    { href: SOCIAL_LINKS.resume, label: isSpanish ? "cv" : "resume", external: true },
    { href: SOCIAL_LINKS.github, label: "github", external: true },
    { href: SOCIAL_LINKS.linkedin, label: "linkedin", external: true },
  ]

  return (
    <>
      {items.map((item) =>
        item.external ? (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            [{item.label}]
          </a>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            className="py-2 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            [{item.label}]
          </Link>
        ),
      )}
    </>
  )
}
