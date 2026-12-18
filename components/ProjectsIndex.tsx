import Link from "next/link"

import Footer from "@/components/Footer"
import Header from "@/components/Header"
import { projects } from "@/data/projects"
import type { Project, ProjectCollection } from "@/types/project"

type Locale = "en" | "es"

const copy = {
  en: {
    title: "Projects",
    intro:
      "Curated to surface the work that best represents product thinking first, while still keeping the broader archive accessible.",
    back: "back to home",
    sections: {
      featured: {
        title: "Featured case studies",
        description:
          "The strongest portfolio pieces: projects with the clearest product framing, implementation depth, and presentation value.",
      },
      archive: {
        title: "Project archive",
        description:
          "Broader engineering work including academic builds, desktop utilities, and exploratory technical projects.",
      },
      automation: {
        title: "Browser automation and scripts",
        description:
          "Secondary experiments focused on automation, DOM scripting, and quality-of-life browser workflows.",
      },
    },
  },
  es: {
    title: "Proyectos",
    intro:
      "Archivo curado del portafolio, separado entre casos destacados, archivo técnico y scripts de automatización secundaria.",
    back: "volver al inicio",
    sections: {
      featured: {
        title: "Casos de estudio destacados",
        description:
          "Las piezas más fuertes del portafolio: proyectos con mejor enfoque de producto, profundidad técnica y valor de presentación.",
      },
      archive: {
        title: "Archivo de proyectos",
        description:
          "Trabajo de ingeniería más amplio, incluyendo proyectos académicos, utilidades de escritorio y exploraciones técnicas.",
      },
      automation: {
        title: "Automatización y scripts de navegador",
        description:
          "Experimentos secundarios enfocados en automatización, scripting del DOM y mejoras de flujo en el navegador.",
      },
    },
  },
} as const

const sectionOrder: ProjectCollection[] = ["featured", "archive", "automation"]

function IndexRow({ locale, project }: { locale: Locale; project: Project }) {
  const content = project.content[locale]

  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className="index-row group grid gap-1 py-4 sm:grid-cols-[13rem_1fr_17rem] sm:items-baseline sm:gap-6"
    >
      <span className="font-semibold group-hover:text-primary">{content.title}</span>
      <span className="text-sm leading-relaxed text-muted-foreground">{content.summary}</span>
      <span className="font-mono text-[11px] leading-relaxed text-muted-foreground sm:text-right">
        {content.stack.slice(0, 4).map((item, i, arr) => (
          <span key={item} className="whitespace-nowrap">
            {item}
            {i < arr.length - 1 ? " / " : ""}
          </span>
        ))}
      </span>
    </Link>
  )
}

export default function ProjectsIndex({ locale }: { locale: Locale }) {
  const grouped = {
    featured: projects.filter((project) => project.collection === "featured"),
    archive: projects.filter((project) => project.collection === "archive"),
    automation: projects.filter((project) => project.collection === "automation"),
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="font-mono text-sm text-muted-foreground">
          <span className="text-primary">$</span> ls ~/projects
        </p>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{copy[locale].title}</h1>
          <Link
            href={`/${locale}`}
            className="term-link"
          >
            [{copy[locale].back}]
          </Link>
        </div>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          {copy[locale].intro}
        </p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">
          {projects.length} {locale === "en" ? "projects" : "proyectos"} ·{" "}
          {grouped.featured.length} {locale === "en" ? "featured" : "destacados"} ·{" "}
          {grouped.archive.length} {locale === "en" ? "archive" : "archivo"} ·{" "}
          {grouped.automation.length} {locale === "en" ? "automation" : "automatización"}
        </p>

        {sectionOrder.map((collection) => (
          <section key={collection} className="mt-14">
            <p className="term-label">{collection}</p>
            <h2 className="mt-3 text-2xl font-semibold">
              {copy[locale].sections[collection].title}
            </h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
              {copy[locale].sections[collection].description}
            </p>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {grouped[collection].map((project) => (
                <IndexRow key={project.slug} locale={locale} project={project} />
              ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </div>
  )
}
