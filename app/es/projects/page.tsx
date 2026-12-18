import type { Metadata } from "next"

import ProjectsIndex from "@/components/ProjectsIndex"

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Archivo curado del portafolio de Jared Cruz, separado entre casos destacados, archivo técnico y scripts de automatización secundaria.",
  alternates: {
    canonical: "/es/projects/",
    languages: {
      en: "/en/projects/",
      es: "/es/projects/",
    },
  },
}

export default function Page() {
  return <ProjectsIndex locale="es" />
}
