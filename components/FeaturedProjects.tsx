import Link from "next/link"

import { projects } from "@/data/projects"
import type { Project } from "@/types/project"
import { getImageSrc } from "@/lib/utils"

type Locale = "en" | "es"

const TOP_CASE_STUDIES = ["arca", "jbooks", "walletalert"]

const copy = {
  en: {
    eyebrow: "featured work",
    title: "Selected case studies",
    description:
      "A focused set of projects that best represent product thinking, implementation depth, and delivery range.",
    cta: "view all projects",
    cardCta: "read case study",
    moreTitle: "more featured",
  },
  es: {
    eyebrow: "trabajo destacado",
    title: "Casos de estudio seleccionados",
    description:
      "Una muestra breve de proyectos que representan mejor el enfoque de producto, la profundidad técnica y el rango de entrega.",
    cta: "ver todos los proyectos",
    cardCta: "ver estudio de caso",
    moreTitle: "más destacados",
  },
} as const

function CaseStudy({ locale, project }: { locale: Locale; project: Project }) {
  const content = project.content[locale]
  const screenshot = project.screenshots?.[0]

  return (
    <article data-testid="project-card" className="border border-border bg-card">
      {screenshot ? (
        <Link
          href={`/${locale}/projects/${project.slug}`}
          className="group block overflow-hidden border-b border-border"
        >
          <img
            src={getImageSrc(screenshot.src)}
            alt={screenshot.alt}
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
            loading="lazy"
          />
        </Link>
      ) : null}
      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-semibold">
          <Link href={`/${locale}/projects/${project.slug}`} className="hover:text-primary">
            {content.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{content.summary}</p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">
          {content.stack.join(" / ")}
        </p>
        <Link
          href={`/${locale}/projects/${project.slug}`}
          className="term-link mt-4 inline-block"
        >
          [{copy[locale].cardCta} -&gt;]
        </Link>
      </div>
    </article>
  )
}

function IndexRow({ locale, project }: { locale: Locale; project: Project }) {
  const content = project.content[locale]

  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      data-testid="project-card"
      className="index-row group grid gap-1 py-4 sm:grid-cols-[14rem_1fr_15rem] sm:items-baseline sm:gap-6"
    >
      <span className="font-semibold group-hover:text-primary">{content.title}</span>
      <span className="text-sm leading-relaxed text-muted-foreground">{content.summary}</span>
      <span className="font-mono text-xs leading-relaxed text-muted-foreground sm:text-right">
        {content.stack.slice(0, 4).join(" / ")}
      </span>
    </Link>
  )
}

export default function FeaturedProjects({ locale }: { locale: Locale }) {
  const featured = projects.filter((project) => project.featured)
  const top = TOP_CASE_STUDIES.map((slug) =>
    featured.find((project) => project.slug === slug),
  ).filter((project): project is Project => Boolean(project))
  const rest = featured.filter((project) => !TOP_CASE_STUDIES.includes(project.slug))

  return (
    <section id="projects" data-testid="featured-projects" className="border-b border-border py-14">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <div>
          <p className="term-label">{copy[locale].eyebrow}</p>
          <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{copy[locale].title}</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            {copy[locale].description}
          </p>
        </div>
        <Link href={`/${locale}/projects`} className="term-link">
          [{copy[locale].cta} -&gt;]
        </Link>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {top.map((project, index) => (
          <div key={project.slug} className={index === 0 ? "lg:col-span-2" : undefined}>
            <CaseStudy locale={locale} project={project} />
          </div>
        ))}
      </div>

      {rest.length ? (
        <div className="mt-12">
          <p className="term-label">{copy[locale].moreTitle}</p>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {rest.map((project) => (
              <IndexRow key={project.slug} locale={locale} project={project} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  )
}
