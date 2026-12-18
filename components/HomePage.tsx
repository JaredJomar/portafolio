import Link from "next/link"

import FeaturedProjects from "@/components/FeaturedProjects"
import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Skills from "@/components/Skills"
import { projects } from "@/data/projects"
import { SITE_URL, SOCIAL_LINKS } from "@/lib/site"
import { getImageSrc } from "@/lib/utils"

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
    previewLabel: "latest case study",
    open: "open",
    proofTitle: "What I optimize for",
    proofCards: [
      {
        title: "Clear user flows",
        body: "Interfaces that reduce friction and keep the core workflow obvious.",
      },
      {
        title: "Reliable implementation",
        body: "APIs, auth, databases, and desktop tooling wired with practical scope.",
      },
      {
        title: "Projects with depth",
        body: "Case studies grounded in tradeoffs, tooling choices, and repeatable setup.",
      },
    ],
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
    previewLabel: "caso de estudio reciente",
    open: "abrir",
    proofTitle: "Lo que priorizo al construir",
    proofCards: [
      {
        title: "Flujos claros",
        body: "Interfaces que reducen la fricción y hacen evidente el flujo principal.",
      },
      {
        title: "Implementación confiable",
        body: "APIs, autenticación, bases de datos y tooling conectados con un alcance realista.",
      },
      {
        title: "Proyectos con profundidad",
        body: "Casos de estudio respaldados por decisiones técnicas, tradeoffs claros y un setup reproducible.",
      },
    ],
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
  const previewProject =
    projects.find((project) => project.slug === "arca") ??
    projects.find((project) => project.featured && project.screenshots?.length)
  const previewContent = previewProject?.content[locale]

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

        {/* Latest case study, large screenshot */}
        {previewProject && previewContent ? (
          <section className="border-b border-border py-14">
            <div className="flex items-baseline justify-between gap-4">
              <p className="term-label">{copy.previewLabel}</p>
              <Link
                href={`${localePath}/projects/${previewProject.slug}`}
                className="term-link"
              >
                [{copy.open} -&gt;]
              </Link>
            </div>
            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              {previewContent.title}
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
              {previewContent.summary}
            </p>
            {previewProject.screenshots?.[0] ? (
              <Link
                href={`${localePath}/projects/${previewProject.slug}`}
                className="shot-frame group mt-6 block max-w-[720px]"
              >
                <img
                  src={getImageSrc(previewProject.screenshots[0].src)}
                  alt={previewProject.screenshots[0].alt}
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                  loading="eager"
                />
              </Link>
            ) : null}
            <p className="shot-caption max-w-[720px] border border-t-0 border-border">
              <span>{previewProject.screenshots?.[0]?.caption ?? previewContent.title}</span>
              <span className="shrink-0">{previewContent.stack.join(" / ")}</span>
            </p>
          </section>
        ) : null}

        {/* Working style */}
        <section className="border-b border-border py-14">
          <p className="term-label">{locale === "en" ? "working style" : "forma de trabajo"}</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{copy.proofTitle}</h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {copy.proofCards.map((card, index) => (
              <article
                key={card.title}
                className="grid gap-2 py-5 sm:grid-cols-[3rem_16rem_1fr] sm:gap-6"
              >
                <p className="font-mono text-sm text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-semibold">{card.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{card.body}</p>
              </article>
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
