import type { Metadata } from "next"

import ProjectsIndex from "@/components/ProjectsIndex"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Curated project archive from Jared Cruz's portfolio, split between featured case studies, broader project work, and browser automation experiments.",
  alternates: {
    canonical: "/en/projects/",
    languages: {
      en: "/en/projects/",
      es: "/es/projects/",
    },
  },
}

export default function Page() {
  return <ProjectsIndex locale="en" />
}
