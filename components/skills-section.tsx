import { skillCategories } from "@/lib/data"

export function SkillsSection() {
  return (
    <section id="skills" className="py-10 border-b border-border">
      <div className="mb-6">
        <h2 className="text-xs font-mono font-medium uppercase tracking-widest text-muted-foreground">
          Technical Skills
        </h2>
      </div>

      <div className="space-y-4">
        {skillCategories.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-6 items-baseline"
          >
            <h3 className="text-xs font-medium text-muted-foreground">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 text-xs text-foreground bg-card border border-border rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
