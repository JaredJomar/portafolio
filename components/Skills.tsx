type Locale = "en" | "es"

const capabilityGroups = [
  {
    category: { en: "Frontend delivery", es: "Entrega frontend" },
    items: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Accessible UI patterns"],
  },
  {
    category: { en: "Backend and data", es: "Backend y datos" },
    items: ["Node.js", "Express", "MongoDB", "PostgreSQL", "REST APIs"],
  },
  {
    category: { en: "Desktop and tooling", es: "Desktop y tooling" },
    items: ["Python", "PyQt5", "PyQt6", "FFmpeg", "yt-dlp"],
  },
  {
    category: { en: "Automation and AI workflows", es: "Automatización e IA aplicada" },
    items: ["OpenAI Whisper", "NLP", "ETL", "Browser automation", "Scripting workflows"],
  },
]

const copy = {
  en: {
    eyebrow: "capabilities",
    title: "Core areas I ship in",
    subtitle:
      "A concise view of the technologies and delivery patterns that appear repeatedly across the portfolio.",
  },
  es: {
    eyebrow: "capacidades",
    title: "Áreas principales donde entrego",
    subtitle:
      "Vista breve de las tecnologías y patrones de entrega que aparecen repetidamente en el portafolio.",
  },
} as const

export default function Skills({ locale = "en" }: { locale?: Locale }) {
  return (
    <section id="skills" className="scroll-mt-20 py-16">
      <p className="term-label">{copy[locale].eyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">{copy[locale].title}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
        {copy[locale].subtitle}
      </p>

      <div className="mt-8 divide-y divide-border border-y border-border">
        {capabilityGroups.map((group) => (
          <div
            key={group.category.en}
            className="grid gap-2 py-5 sm:grid-cols-[16rem_1fr] sm:gap-6"
          >
            <h3 className="font-mono text-sm font-semibold">{group.category[locale]}</h3>
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">
              {group.items.join(" / ")}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
