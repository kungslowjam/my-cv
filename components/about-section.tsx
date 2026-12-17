import { about, researchInterests } from "@/lib/data"

export function AboutSection() {
  return (
    <section id="about" className="py-10 border-b border-border">
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 md:gap-8">
        <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground md:pt-1">
          Profile
        </h2>

        <div className="space-y-4">
          <div className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-pretty">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="pt-2">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
              Research Interests
            </p>
            <div className="flex flex-wrap gap-1.5">
              {researchInterests.map((interest) => (
                <span
                  key={interest.name}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-secondary text-foreground border border-border/70"
                >
                  {interest.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
