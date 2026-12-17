import { experiences } from "@/lib/data"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-10 border-b border-border">
      <div className="mb-6">
        <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground">
          Experience
        </h2>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <article
            key={index}
            className="cv-item grid grid-cols-1 md:grid-cols-[140px_1fr] gap-2 md:gap-8"
          >
            <div className="font-mono text-xs text-muted-foreground md:pt-0.5 flex items-center md:items-start gap-2 md:flex-col">
              <span>{exp.period}</span>
              {exp.current && (
                <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                  Current
                </span>
              )}
            </div>

            <div className="space-y-2">
              <div>
                <h3 className="text-[15px] font-semibold text-foreground leading-snug">
                  {exp.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {exp.company}
                  {"location" in exp && exp.location ? (
                    <span className="text-muted-foreground/80"> · {exp.location}</span>
                  ) : null}
                </p>
              </div>

              {"highlights" in exp && exp.highlights?.length ? (
                <ul className="space-y-1.5 text-sm text-muted-foreground pl-4 list-disc marker:text-border">
                  {exp.highlights.map((bullet, i) => (
                    <li key={i} className="leading-relaxed">
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                  {exp.description}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
