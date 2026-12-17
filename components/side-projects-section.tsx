import Image from "next/image"
import { ArrowUpRight, Github, Youtube } from "lucide-react"
import { sideProjects } from "@/lib/data"

export function SideProjectsSection() {
  return (
    <section id="side-projects" className="py-10 border-b border-border">
      <div className="mb-6">
        <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground">
          Side Projects & Open Source
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sideProjects.map((project, index) => (
          <article
            key={index}
            className="cv-item group flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:border-foreground/30 transition-colors"
          >
            {project.image && (
              <div className="no-print relative aspect-[16/9] w-full bg-muted/40 border-b border-border overflow-hidden">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 640px) 420px, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            )}

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground leading-snug">
                    {project.title}
                  </h3>
                  <div className="no-print flex items-center gap-1 shrink-0">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub Repository"
                        aria-label={`${project.title} on GitHub`}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.youtube && (
                      <a
                        href={project.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="YouTube Demo"
                        aria-label={`${project.title} demo on YouTube`}
                        className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Youtube className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-muted-foreground text-pretty">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground bg-secondary rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center gap-0.5 text-[11px] font-medium text-muted-foreground hover:text-foreground shrink-0 transition-colors"
                  >
                    Code
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
