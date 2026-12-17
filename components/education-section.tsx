import Image from "next/image"
import { education } from "@/lib/data"

export function EducationSection() {
  return (
    <section id="education" className="py-10 border-b border-border">
      <div className="mb-6">
        <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground">
          Education
        </h2>
      </div>

      <div className="space-y-8">
        {education.map((edu, index) => (
          <article
            key={index}
            className="cv-item grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-8"
          >
            <div className="font-mono text-xs text-muted-foreground md:pt-1 flex items-center md:items-start gap-2 md:flex-col">
              <span>{edu.year}</span>
              {"badge" in edu && edu.badge ? (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium rounded bg-blue-500/10 text-blue-700 dark:text-blue-400">
                  {edu.badge}
                </span>
              ) : edu.current ? (
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  Current
                </span>
              ) : null}
            </div>

            <div className="space-y-2.5">
              <div className="flex items-start gap-3">
                {edu.logo && (
                  <div className="relative w-9 h-9 shrink-0 rounded-md overflow-hidden bg-white border border-border p-1 mt-0.5">
                    <Image
                      src={edu.logo}
                      alt={edu.institution}
                      fill
                      className="object-contain p-0.5"
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-[15px] font-semibold text-foreground leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground">{edu.institution}</p>
                </div>
              </div>

              <ul className="space-y-1.5 text-sm text-muted-foreground pl-4 list-disc marker:text-border">
                {edu.highlights.map((item, i) => (
                  <li key={i} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
