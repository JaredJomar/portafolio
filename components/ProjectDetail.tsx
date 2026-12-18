import Link from "next/link"

import Footer from "@/components/Footer"
import Header from "@/components/Header"
import type { Project } from "@/types/project"
import { getImageSrc } from "@/lib/utils"

type Locale = "en" | "es"

const copy = {
  en: {
    back: "back to projects",
    collections: {
      featured: "featured case study",
      archive: "project archive",
      automation: "automation script",
    },
    context: "Context",
    problem: "Problem",
    solution: "Solution",
    decisions: "Key decisions",
    screenshots: "Screenshots",
    features: "Key features",
    results: "Results",
    stack: "Stack",
    links: "Links",
    repo: "repository",
    live: "live demo",
    docs: "documentation",
  },
  es: {
    back: "volver a proyectos",
    collections: {
      featured: "caso destacado",
      archive: "archivo",
      automation: "script de automatización",
    },
    context: "Contexto",
    problem: "Problema",
    solution: "Solución",
    decisions: "Decisiones clave",
    screenshots: "Capturas",
    features: "Características clave",
    results: "Resultados",
    stack: "Stack",
    links: "Enlaces",
    repo: "repositorio",
    live: "demo",
    docs: "documentación",
  },
} as const

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="border-t border-border py-9">
      <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em]">
        <span className="text-primary">##</span> {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-3xl space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
          <span className="font-mono text-primary">-</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ProjectDetail({
  locale,
  project,
}: {
  locale: Locale
  project: Project
}) {
  const content = project.content[locale]
  const labels = copy[locale]
  const linkItems: { href: string; label: string }[] = [
    ...(content.links.repo ? [{ href: content.links.repo, label: labels.repo }] : []),
    ...(content.links.live ? [{ href: content.links.live, label: labels.live }] : []),
    ...(content.links.docs ? [{ href: content.links.docs, label: labels.docs }] : []),
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <Link
            href={`/${locale}/projects`}
            className="term-link"
          >
            [&lt;- {labels.back}]
          </Link>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            {labels.collections[project.collection]}
          </p>
        </div>

        <header className="py-10">
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-primary">$</span> cat {project.slug}/README.md
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {content.summary}
          </p>
          <p className="mt-5 font-mono text-sm text-muted-foreground">
            {content.stack.join(" / ")}
          </p>
          {linkItems.length ? (
            <p className="mt-3 flex flex-wrap gap-x-4 font-mono text-sm">
              {linkItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link"
                >
                  [{item.label}]
                </a>
              ))}
            </p>
          ) : null}
        </header>

        {project.screenshots?.length ? (
          <section data-testid="case-study-screenshots" className="border-t border-border py-8">
            <h2 className="font-mono text-sm font-semibold uppercase tracking-[0.14em]">
              <span className="text-primary">##</span> {labels.screenshots}
            </h2>
            <div className="mt-6 space-y-6">
              {project.screenshots.map(({ src, alt, caption }) => (
                <figure key={src} className="shot-frame max-w-[720px]">
                  <img
                    src={getImageSrc(src)}
                    alt={alt}
                    className="w-full bg-muted"
                    loading="lazy"
                    decoding="async"
                  />
                  {caption ? (
                    <figcaption className="shot-caption">
                      <span>{caption}</span>
                      <span className="shrink-0 text-muted-foreground/70">{src.split("/").pop()}</span>
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {content.context ? (
          <Section title={labels.context}>
            <p className="max-w-3xl leading-[1.75] text-muted-foreground">{content.context}</p>
          </Section>
        ) : null}

        <Section title={labels.problem}>
          <p className="max-w-3xl leading-[1.75] text-muted-foreground">{content.problem}</p>
        </Section>

        <Section title={labels.solution}>
          <p className="max-w-3xl leading-[1.75] text-muted-foreground">{content.solution}</p>
        </Section>

        {content.decisions?.length ? (
          <Section title={labels.decisions}>
            <BulletList items={content.decisions} />
          </Section>
        ) : null}

        <Section title={labels.features}>
          <BulletList items={content.features} />
        </Section>

        {content.results?.length ? (
          <Section title={labels.results}>
            <BulletList items={content.results} />
          </Section>
        ) : null}

        <Section title={labels.stack}>
          <p className="font-mono text-sm leading-relaxed text-muted-foreground">
            {content.stack.join(" / ")}
          </p>
        </Section>

        {linkItems.length ? (
          <Section title={labels.links}>
            <p className="flex flex-wrap gap-x-4 font-mono text-sm">
              {linkItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="term-link"
                >
                  [{item.label}]
                </a>
              ))}
            </p>
          </Section>
        ) : null}
      </main>
      <Footer />
    </div>
  )
}
