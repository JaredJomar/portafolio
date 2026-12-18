import Link from "next/link"

import FeaturedProjects from "@/components/FeaturedProjects"
import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Skills from "@/components/Skills"
import { projects } from "@/data/projects"
import { SITE_URL, SOCIAL_LINKS } from "@/lib/site"

type Locale = "en" | "es"

const homeCopy = {
  en: {
    role: "Computer Engineering Graduate",
    location: "Puerto Rico",
    description:
      "Portfolio focused on full-stack web apps, desktop tooling, automation, and applied AI workflows. I care about useful scope, strong defaults, and maintainable delivery.",
    availability: "Open to full-time entry-level roles starting January 2027.",
    stackLine: "Next.js / React / TypeScript / Python / Node.js / PostgreSQL",
    links: {
      projects: "projects",
      github: "github",
      linkedin: "linkedin",
      resume: "resume",
      email: "email",
    },
    stats: [
      { value: `${projects.length}+`, label: "public projects" },
      {
        value: `${projects.filter((project) => project.featured).length}`,
        label: "featured case studies",
      },
      { value: "2", label: "site languages" },
    ],
  },
  es: {
    role: "Graduado de Ingeniería en Computadoras",
    location: "Puerto Rico",
    description:
      "Portafolio centrado en aplicaciones web full-stack, herramientas de escritorio, automatización y flujos de IA aplicada. Me enfoco en resolver problemas reales con buen criterio técnico, alcance útil y código mantenible.",
    availability:
      "Disponible para posiciones full-time de nivel inicial a partir de enero de 2027.",
    stackLine: "Next.js / React / TypeScript / Python / Node.js / PostgreSQL",
    links: {
      projects: "proyectos",
      github: "github",
      linkedin: "linkedin",
      resume: "cv",
      email: "email",
    },
    stats: [
      { value: `${projects.length}+`, label: "proyectos públicos" },
      {
        value: `${projects.filter((project) => project.featured).length}`,
        label: "casos destacados",
      },
      { value: "2", label: "idiomas del sitio" },
    ],
  },
} as const

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale]
  const localePath = locale === "en" ? "/en" : "/es"

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jared Cruz",
    url: `${SITE_URL}${localePath}/`,
    jobTitle: copy.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Puerto Rico",
    },
    sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin],
  }

  const heroLinks = [
    { href: `${localePath}/projects`, label: copy.links.projects, external: false },
    { href: SOCIAL_LINKS.github, label: copy.links.github, external: true },
    { href: SOCIAL_LINKS.linkedin, label: copy.links.linkedin, external: true },
    { href: SOCIAL_LINKS.resume, label: copy.links.resume, external: true },
    { href: SOCIAL_LINKS.email, label: copy.links.email, external: false },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        {/* README-style hero */}
        <section className="border-b border-border py-16 sm:py-24">
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-primary">$</span> whoami<span className="term-cursor" aria-hidden="true" />
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Jared Jomar Cruz Colón
          </h1>
          <p className="mt-3 font-mono text-sm text-muted-foreground sm:text-base">
            {copy.role} <span className="text-primary">·</span> {copy.location}
          </p>
          <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
            {copy.description}
          </p>

          <dl className="mt-8 space-y-2 font-mono text-sm">
            <div className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-muted-foreground">stack</dt>
              <dd>{copy.stackLine}</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-muted-foreground">status</dt>
              <dd>
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-primary align-middle" />
                {copy.availability}
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-muted-foreground">links</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1">
                {heroLinks.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="term-link"
                    >
                      [{link.label}]
                    </a>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="term-link"
                    >
                      [{link.label}]
                    </Link>
                  ),
                )}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-border pt-6 font-mono text-sm">
            {copy.stats.map((stat) => (
              <p key={stat.label}>
                <span className="text-xl font-bold tabular-nums text-foreground">{stat.value}</span>{" "}
                <span className="text-muted-foreground">{stat.label}</span>
              </p>
            ))}
          </div>
        </section>


        <FeaturedProjects locale={locale} />
        <Skills locale={locale} />
      </main>
      <Footer />
    </div>
  )
}
