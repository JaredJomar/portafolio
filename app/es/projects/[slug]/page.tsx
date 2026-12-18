import type { Metadata } from "next"
import { notFound } from "next/navigation"

import ProjectDetail from "@/components/ProjectDetail"
import { projects } from "@/data/projects"

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return {
      title: "Proyecto no encontrado",
    }
  }

  return {
    title: project.content.es.title,
    description: project.content.es.summary,
    alternates: {
      canonical: `/es/projects/${project.slug}/`,
      languages: {
        en: `/en/projects/${project.slug}/`,
        es: `/es/projects/${project.slug}/`,
      },
    },
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{
    slug: string
  }>
}) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    notFound()
  }

  return <ProjectDetail locale="es" project={project} />
}
