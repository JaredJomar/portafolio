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
      title: "Project not found",
    }
  }

  return {
    title: project.content.en.title,
    description: project.content.en.summary,
    alternates: {
      canonical: `/en/projects/${project.slug}/`,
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

  return <ProjectDetail locale="en" project={project} />
}
